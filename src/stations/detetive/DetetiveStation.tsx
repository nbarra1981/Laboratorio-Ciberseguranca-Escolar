import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  AlertTriangle,
  Briefcase,
  Compass,
  GraduationCap,
  ImagePlus,
  Loader2,
  Lock,
  MessageSquare,
  Mic,
  MicOff,
  Monitor,
  MonitorOff,
  PhoneOff,
  Play,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Volume2,
} from 'lucide-react';
import type { StationComponentProps } from '../../core/types';
import { LearningReportView } from './components/LearningReportView';
import {
  DETETIVE_MODES,
  DETETIVE_PROFILES,
  PEDAGOGICAL_MOTTO,
  PRIVACY_NOTICE_BODY,
  PRIVACY_NOTICE_TITLE,
  float32ToPcm16Base64,
  getModeOption,
  getProfileOption,
  normalizeLearningReport,
  pcm16Base64ToFloat32,
  resampleFloat32,
} from './logic/detetiveLogic';
import type {
  DetetiveMode,
  DetetiveProfile,
  LearningReport,
  SessionTransport,
  TranscriptEntry,
  TutorActivityState,
} from './logic/detetiveTypes';

type StationPhase = 'setup' | 'active' | 'report';

function formatClockTime(): string {
  return new Date().toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createEntryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function DetetiveStation({ onBackToHub }: StationComponentProps) {
  const [phase, setPhase] = useState<StationPhase>('setup');
  const [selectedProfile, setSelectedProfile] = useState<DetetiveProfile>('aluno');
  const [selectedMode, setSelectedMode] = useState<DetetiveMode>('exploracao');

  const [transport, setTransport] = useState<SessionTransport>('none');
  const [tutorState, setTutorState] = useState<TutorActivityState>('idle');
  const [statusBanner, setStatusBanner] = useState<string>('');
  const [unavailableMessage, setUnavailableMessage] = useState<string>('');

  const [isMicActive, setIsMicActive] = useState<boolean>(false);
  const [isScreenSharing, setIsScreenSharing] = useState<boolean>(false);
  const [mediaNotice, setMediaNotice] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);

  const [report, setReport] = useState<LearningReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);

  const screenShareSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === 'function');

  // Mutable refs for real-time audio/video/WebSocket callbacks (no stale closures)
  const wsRef = useRef<WebSocket | null>(null);
  const transportRef = useRef<SessionTransport>('none');
  const sessionEndingRef = useRef<boolean>(false);
  const isUnavailableRef = useRef<boolean>(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const micProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const micSilentGainRef = useRef<GainNode | null>(null);
  const activeOutputSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const nextStartTimeRef = useRef<number>(0);

  const screenStreamRef = useRef<MediaStream | null>(null);
  const screenVideoRef = useRef<HTMLVideoElement | null>(null);
  const screenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenIntervalRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const textInputRef = useRef<HTMLTextAreaElement | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const transcriptRef = useRef<TranscriptEntry[]>([]);

  const liveInputBufferIdRef = useRef<string | null>(null);
  const liveOutputBufferIdRef = useRef<string | null>(null);

  useEffect(() => {
    transcriptRef.current = transcript;
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [transcript]);

  useEffect(() => {
    transportRef.current = transport;
  }, [transport]);

  const stopAllPlayback = useCallback(() => {
    for (const source of activeOutputSourcesRef.current) {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Ignore already stopped sources
      }
    }
    activeOutputSourcesRef.current = [];
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  }, []);

  const stopMicrophone = useCallback(() => {
    if (micProcessorRef.current) {
      try {
        micProcessorRef.current.onaudioprocess = null;
        micProcessorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      micProcessorRef.current = null;
    }
    if (micSilentGainRef.current) {
      try {
        micSilentGainRef.current.disconnect();
      } catch {
        // Ignore
      }
      micSilentGainRef.current = null;
    }
    if (micSourceRef.current) {
      try {
        micSourceRef.current.disconnect();
      } catch {
        // Ignore
      }
      micSourceRef.current = null;
    }
    if (micStreamRef.current) {
      for (const track of micStreamRef.current.getTracks()) {
        track.stop();
      }
      micStreamRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      void inputAudioCtxRef.current.close().catch(() => undefined);
      inputAudioCtxRef.current = null;
    }
    setIsMicActive(false);
  }, []);

  const stopScreenShare = useCallback(() => {
    if (screenIntervalRef.current !== null) {
      window.clearInterval(screenIntervalRef.current);
      screenIntervalRef.current = null;
    }
    if (screenStreamRef.current) {
      for (const track of screenStreamRef.current.getTracks()) {
        track.stop();
      }
      screenStreamRef.current = null;
    }
    if (screenVideoRef.current) {
      screenVideoRef.current.srcObject = null;
    }
    setIsScreenSharing(false);
  }, []);

  const teardownAllConnections = useCallback(() => {
    sessionEndingRef.current = true;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    stopMicrophone();
    stopScreenShare();
    stopAllPlayback();

    if (outputAudioCtxRef.current) {
      void outputAudioCtxRef.current.close().catch(() => undefined);
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'end_session' }));
        }
        ws.close();
      } catch {
        // Ignore socket cleanup errors
      }
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [stopAllPlayback, stopMicrophone, stopScreenShare]);

  useEffect(() => {
    return () => {
      teardownAllConnections();
    };
  }, [teardownAllConnections]);

  const appendOrMergeLiveTranscript = useCallback(
    (role: 'user' | 'tutor', deltaText: string, via: 'voice' | 'text') => {
      const clean = deltaText;
      if (!clean.trim()) return;
      const targetRef = role === 'user' ? liveInputBufferIdRef : liveOutputBufferIdRef;

      setTranscript((prev) => {
        const activeId = targetRef.current;
        if (activeId) {
          return prev.map((item) =>
            item.id === activeId ? { ...item, text: `${item.text}${clean}` } : item,
          );
        }
        const nextId = createEntryId();
        targetRef.current = nextId;
        return [
          ...prev,
          {
            id: nextId,
            role,
            text: clean.trimStart(),
            timestamp: formatClockTime(),
            via,
          },
        ];
      });
    },
    [],
  );

  const playPcm24Chunk = useCallback((base64Audio: string) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!outputAudioCtxRef.current) {
      try {
        outputAudioCtxRef.current = new AudioCtx({ sampleRate: 24000 });
      } catch {
        outputAudioCtxRef.current = new AudioCtx();
      }
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    }
    const ctx = outputAudioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const floatSamples = pcm16Base64ToFloat32(base64Audio);
    if (floatSamples.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, floatSamples.length, 24000);
    audioBuffer.getChannelData(0).set(floatSamples);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const startAt = Math.max(ctx.currentTime, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;

    activeOutputSourcesRef.current.push(source);
    setTutorState('responding');

    source.onended = () => {
      activeOutputSourcesRef.current = activeOutputSourcesRef.current.filter((item) => item !== source);
      if (activeOutputSourcesRef.current.length === 0 && !sessionEndingRef.current) {
        setTutorState('listening');
      }
    };
  }, []);

  const captureScreenFrameBase64 = useCallback((): string | null => {
    const video = screenVideoRef.current;
    if (!video || !screenStreamRef.current || video.readyState < 2 || video.videoWidth === 0) {
      return null;
    }
    let canvas = screenCanvasRef.current;
    if (!canvas) {
      canvas = document.createElement('canvas');
      screenCanvasRef.current = canvas;
    }
    const maxWidth = 960;
    const scale = Math.min(1, maxWidth / video.videoWidth);
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
    const commaIdx = dataUrl.indexOf(',');
    return commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : null;
  }, []);

  const sendTextToFallbackChat = useCallback(
    async (options: { message: string; isOpening?: boolean; screenFrame?: string | null }) => {
      const controller = new AbortController();
      abortControllerRef.current = controller;
      setTutorState('processing');

      try {
        const res = await fetch('/api/detetive/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            profile: selectedProfile,
            mode: selectedMode,
            isOpening: Boolean(options.isOpening),
            message: options.message,
            screenFrameBase64: options.screenFrame || undefined,
            history: transcriptRef.current
              .filter((entry) => entry.role === 'user' || entry.role === 'tutor')
              .slice(-14)
              .map((entry) => ({ role: entry.role, text: entry.text })),
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data?.reply) {
          throw new Error(data?.error || 'O Detetive Digital encontra-se temporariamente indisponível.');
        }

        if (sessionEndingRef.current) return;

        setTutorState('responding');
        setTranscript((prev) => [
          ...prev,
          {
            id: createEntryId(),
            role: 'tutor',
            text: data.reply,
            timestamp: formatClockTime(),
            via: 'text',
          },
        ]);
        window.setTimeout(() => {
          if (!sessionEndingRef.current) {
            setTutorState('listening');
          }
        }, 350);
      } catch (err) {
        if (controller.signal.aborted || sessionEndingRef.current) {
          return;
        }
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'O Detetive Digital encontra-se temporariamente indisponível.';
        setUnavailableMessage(message);
        setTutorState('unavailable');
      }
    },
    [selectedMode, selectedProfile],
  );

  const activateTextFallback = useCallback(
    async (noticeMessage: string) => {
      stopMicrophone();
      stopAllPlayback();
      if (wsRef.current) {
        try {
          wsRef.current.close();
        } catch {
          // Ignore
        }
        wsRef.current = null;
      }

      setTransport('text_fallback');
      setStatusBanner(noticeMessage);

      if (transcriptRef.current.filter((item) => item.role === 'tutor').length === 0) {
        await sendTextToFallbackChat({ message: '', isOpening: true });
      } else {
        setTutorState('listening');
      }
    },
    [sendTextToFallbackChat, stopAllPlayback, stopMicrophone],
  );

  const handleStartSession = useCallback(() => {
    teardownAllConnections();
    sessionEndingRef.current = false;
    isUnavailableRef.current = false;
    liveInputBufferIdRef.current = null;
    liveOutputBufferIdRef.current = null;

    setTranscript([]);
    setReport(null);
    setUnavailableMessage('');
    setStatusBanner('');
    setMediaNotice('');
    setTransport('none');
    setTutorState('connecting');
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProtocol}//${window.location.host}/api/detetive/live?profile=${encodeURIComponent(
      selectedProfile,
    )}&mode=${encodeURIComponent(selectedMode)}`;

    let settled = false;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    const connectionTimer = window.setTimeout(() => {
      if (!settled && !sessionEndingRef.current) {
        settled = true;
        void activateTextFallback(
          'A ligação por voz demorou demasiado tempo a responder. Disponibilizámos a interação por texto.',
        );
      }
    }, 6500);

    ws.onmessage = (event) => {
      if (sessionEndingRef.current) return;
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }

      if (msg.type === 'ready') {
        settled = true;
        window.clearTimeout(connectionTimer);
        setTransport('live_voice');
        setTutorState('listening');
        setStatusBanner('');
      } else if (msg.type === 'audio' && typeof msg.data === 'string') {
        playPcm24Chunk(msg.data);
      } else if (msg.type === 'input_transcript' && typeof msg.text === 'string') {
        appendOrMergeLiveTranscript('user', msg.text, 'voice');
      } else if (msg.type === 'output_transcript' && typeof msg.text === 'string') {
        appendOrMergeLiveTranscript('tutor', msg.text, 'voice');
      } else if (msg.type === 'interrupted') {
        stopAllPlayback();
        liveOutputBufferIdRef.current = null;
        setTutorState('listening');
      } else if (msg.type === 'turn_complete') {
        liveInputBufferIdRef.current = null;
        liveOutputBufferIdRef.current = null;
        if (activeOutputSourcesRef.current.length === 0) {
          setTutorState('listening');
        }
      } else if (msg.type === 'fallback_text') {
        settled = true;
        window.clearTimeout(connectionTimer);
        const notice =
          typeof msg.message === 'string'
            ? msg.message
            : 'O modo de voz em tempo real está temporariamente indisponível. Podes continuar por texto.';
        void activateTextFallback(notice);
      } else if (msg.type === 'unavailable') {
        settled = true;
        isUnavailableRef.current = true;
        window.clearTimeout(connectionTimer);
        const errText =
          typeof msg.message === 'string'
            ? msg.message
            : 'O Detetive Digital encontra-se temporariamente indisponível.';
        setUnavailableMessage(errText);
        setTutorState('unavailable');
      }
    };

    ws.onerror = () => {
      if (!settled && !sessionEndingRef.current && !isUnavailableRef.current) {
        settled = true;
        window.clearTimeout(connectionTimer);
        void activateTextFallback(
          'Não foi possível estabelecer a ligação de voz em tempo real. Ativámos a interação por texto.',
        );
      }
    };

    ws.onclose = () => {
      window.clearTimeout(connectionTimer);
      if (
        !sessionEndingRef.current &&
        !isUnavailableRef.current &&
        (!settled || transportRef.current === 'live_voice')
      ) {
        settled = true;
        void activateTextFallback(
          'A ligação de voz em tempo real foi encerrada. Podes continuar a sessão por texto.',
        );
      }
    };
  }, [
    activateTextFallback,
    appendOrMergeLiveTranscript,
    playPcm24Chunk,
    selectedMode,
    selectedProfile,
    stopAllPlayback,
    teardownAllConnections,
  ]);

  const handleToggleMicrophone = useCallback(async () => {
    setMediaNotice('');
    if (isMicActive) {
      stopMicrophone();
      return;
    }

    if (transportRef.current !== 'live_voice' || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      setMediaNotice(
        'O microfone em tempo real só funciona quando a ligação de voz está ativa. Podes usar a caixa de texto abaixo.',
      );
      return;
    }

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setMediaNotice(
        'Este navegador ou janela incorporada não permite acesso ao microfone. Podes continuar a investigação por texto.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      micStreamRef.current = stream;

      const [audioTrack] = stream.getAudioTracks();
      if (audioTrack) {
        audioTrack.addEventListener('ended', () => {
          stopMicrophone();
        });
      }

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      let inputCtx: AudioContext;
      try {
        inputCtx = new AudioCtx({ sampleRate: 16000 });
      } catch {
        inputCtx = new AudioCtx();
      }
      if (inputCtx.state === 'suspended') {
        await inputCtx.resume();
      }
      inputAudioCtxRef.current = inputCtx;

      const source = inputCtx.createMediaStreamSource(stream);
      micSourceRef.current = source;

      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      micProcessorRef.current = processor;

      const silentGain = inputCtx.createGain();
      silentGain.gain.value = 0;
      micSilentGainRef.current = silentGain;

      processor.onaudioprocess = (event) => {
        if (
          sessionEndingRef.current ||
          !wsRef.current ||
          wsRef.current.readyState !== WebSocket.OPEN
        ) {
          return;
        }
        const inputSamples = event.inputBuffer.getChannelData(0);
        const resampled = resampleFloat32(inputSamples, inputCtx.sampleRate, 16000);
        const pcmBase64 = float32ToPcm16Base64(resampled);
        wsRef.current.send(JSON.stringify({ type: 'audio', data: pcmBase64 }));
      };

      source.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(inputCtx.destination);

      setIsMicActive(true);
      setTutorState('listening');
    } catch (err) {
      stopMicrophone();
      const errName = err instanceof DOMException ? err.name : '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
        setMediaNotice(
          'Permissão do microfone recusada ou bloqueada pelo navegador. Autoriza o microfone na barra de endereço (ou abre a aplicação num separador autónomo) ou continua por texto.',
        );
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        setMediaNotice('Não foi detetado nenhum microfone ligado ao dispositivo. Podes continuar por texto.');
      } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
        setMediaNotice(
          'O microfone está a ser utilizado por outra aplicação. Fecha-a ou continua a investigação por texto.',
        );
      } else {
        setMediaNotice(
          'Não foi possível ativar o microfone. Verifica as permissões do navegador ou continua por texto.',
        );
      }
    }
  }, [isMicActive, stopMicrophone]);

  const sendCurrentScreenFrameIfLive = useCallback(() => {
    if (
      sessionEndingRef.current ||
      transportRef.current !== 'live_voice' ||
      !wsRef.current ||
      wsRef.current.readyState !== WebSocket.OPEN
    ) {
      return;
    }
    const frame = captureScreenFrameBase64();
    if (frame) {
      wsRef.current.send(JSON.stringify({ type: 'video', data: frame }));
    }
  }, [captureScreenFrameBase64]);

  const handleToggleScreenShare = useCallback(async () => {
    setMediaNotice('');
    if (isScreenSharing) {
      stopScreenShare();
      return;
    }

    if (!screenShareSupported) {
      setMediaNotice(
        'A partilha de ecrã em direto não é suportada neste navegador. Podes usar «Anexar captura de ecrã».',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
      screenStreamRef.current = stream;
      setIsScreenSharing(true);

      const [videoTrack] = stream.getVideoTracks();
      if (videoTrack) {
        videoTrack.addEventListener('ended', () => {
          stopScreenShare();
        });
      }

      if (screenVideoRef.current) {
        screenVideoRef.current.srcObject = stream;
        screenVideoRef.current.onloadedmetadata = () => {
          sendCurrentScreenFrameIfLive();
        };
        void screenVideoRef.current.play().catch(() => undefined);
      }

      screenIntervalRef.current = window.setInterval(() => {
        sendCurrentScreenFrameIfLive();
      }, 1000);
    } catch (err) {
      stopScreenShare();
      const errName = err instanceof DOMException ? err.name : '';
      if (errName === 'NotAllowedError' || errName === 'SecurityError') {
        setMediaNotice(
          'A partilha de ecrã foi bloqueada pela política de segurança da janela incorporada ou não foi autorizada. Podes abrir a aplicação num separador próprio ou usar «Anexar captura» para enviar uma imagem em segurança.',
        );
      } else if (errName === 'AbortError') {
        setMediaNotice('A partilha de ecrã foi cancelada.');
      } else if (errName === 'NotFoundError' || errName === 'OverconstrainedError') {
        setMediaNotice(
          'Não foi possível iniciar a captura de ecrã neste dispositivo. Usa «Anexar captura» se pretenderes analisar uma imagem.',
        );
      } else {
        setMediaNotice(
          'Não foi possível iniciar a partilha de ecrã. Podes usar «Anexar captura» ou descrever a situação por texto.',
        );
      }
    }
  }, [isScreenSharing, screenShareSupported, sendCurrentScreenFrameIfLive, stopScreenShare]);

  useEffect(() => {
    if (isScreenSharing && screenStreamRef.current && screenVideoRef.current) {
      screenVideoRef.current.srcObject = screenStreamRef.current;
      screenVideoRef.current.onloadedmetadata = () => {
        sendCurrentScreenFrameIfLive();
      };
      void screenVideoRef.current.play().catch(() => undefined);
    }
  }, [isScreenSharing, sendCurrentScreenFrameIfLive]);

  const submitUserText = useCallback(
    async (rawText: string, overrideFrame?: string | null) => {
      const trimmed = rawText.trim();
      const frame = overrideFrame !== undefined ? overrideFrame : isScreenSharing ? captureScreenFrameBase64() : null;
      if (!trimmed && !frame) return;

      if (tutorState === 'unavailable') {
        return;
      }

      liveInputBufferIdRef.current = null;
      liveOutputBufferIdRef.current = null;

      const userEntry: TranscriptEntry = {
        id: createEntryId(),
        role: 'user',
        text: trimmed || 'Partilhei uma captura do ecrã para análise de segurança.',
        timestamp: formatClockTime(),
        via: frame && !trimmed ? 'screen' : 'text',
      };
      setTranscript((prev) => [...prev, userEntry]);
      setTextInput('');

      if (
        transportRef.current === 'live_voice' &&
        wsRef.current &&
        wsRef.current.readyState === WebSocket.OPEN
      ) {
        setTutorState('processing');
        if (frame) {
          wsRef.current.send(JSON.stringify({ type: 'video', data: frame }));
        }
        wsRef.current.send(JSON.stringify({ type: 'text', text: trimmed || userEntry.text }));
      } else {
        await sendTextToFallbackChat({
          message: trimmed,
          screenFrame: frame,
        });
      }
    },
    [captureScreenFrameBase64, isScreenSharing, sendTextToFallbackChat, tutorState],
  );

  const handleImageFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;

      setMediaNotice('');
      if (!file.type.startsWith('image/')) {
        setMediaNotice('Seleciona apenas uma imagem válida (PNG, JPG ou WebP) sem dados pessoais reais.');
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('Falha ao ler a imagem.'));
          el.src = objectUrl;
        });

        const maxWidth = 960;
        const scale = Math.min(1, maxWidth / Math.max(1, img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas indisponível');
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
        const commaIdx = dataUrl.indexOf(',');
        const frameBase64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : '';
        if (!frameBase64) {
          throw new Error('Imagem vazia');
        }

        const promptText =
          textInput.trim() ||
          'Anexei temporariamente uma captura de ecrã simulada para análise de cibersegurança. O que devo observar primeiro?';
        await submitUserText(promptText, frameBase64);
      } catch {
        setMediaNotice('Não foi possível processar a imagem selecionada. Tenta outro ficheiro PNG ou JPG.');
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    },
    [submitUserText, textInput],
  );

  const handleTextFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitUserText(textInput);
  };

  const handleEndSession = useCallback(async () => {
    const capturedTranscript = [...transcriptRef.current];
    teardownAllConnections();
    setPhase('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTutorState('ended');
    setIsGeneratingReport(true);

    try {
      const res = await fetch('/api/detetive/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: selectedProfile,
          mode: selectedMode,
          transcript: capturedTranscript.map((item) => ({
            role: item.role,
            text: item.text,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.report) {
        setReport(
          normalizeLearningReport(
            data.report,
            selectedProfile,
            selectedMode,
            capturedTranscript,
          ),
        );
      } else {
        setReport(
          normalizeLearningReport(null, selectedProfile, selectedMode, capturedTranscript),
        );
      }
    } catch {
      setReport(
        normalizeLearningReport(null, selectedProfile, selectedMode, capturedTranscript),
      );
    } finally {
      setIsGeneratingReport(false);
    }
  }, [selectedMode, selectedProfile, teardownAllConnections]);

  const handleStartNewSession = useCallback(() => {
    teardownAllConnections();
    setTranscript([]);
    setReport(null);
    setUnavailableMessage('');
    setStatusBanner('');
    setMediaNotice('');
    setTransport('none');
    setTutorState('idle');
    setPhase('setup');
  }, [teardownAllConnections]);

  const activeProfileInfo = getProfileOption(selectedProfile);
  const activeModeInfo = getModeOption(selectedMode);
  const starterChips = activeProfileInfo.starterPrompts[selectedMode] || [];

  const statusMeta = (() => {
    switch (tutorState) {
      case 'connecting':
        return {
          label: 'A ligar ao tutor...',
          dotClass: 'bg-sky-500 animate-pulse',
          boxClass:
            'bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200',
        };
      case 'listening':
        return {
          label: 'A escutar',
          dotClass: 'bg-emerald-500 animate-pulse',
          boxClass:
            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200',
        };
      case 'processing':
        return {
          label: 'A processar informação',
          dotClass: 'bg-amber-500 animate-ping',
          boxClass:
            'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200',
        };
      case 'responding':
        return {
          label: 'A responder',
          dotClass: 'bg-sky-600 animate-pulse',
          boxClass:
            'bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200',
        };
      case 'unavailable':
        return {
          label: 'Temporariamente indisponível',
          dotClass: 'bg-rose-500',
          boxClass:
            'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200',
        };
      default:
        return {
          label: 'Em espera',
          dotClass: 'bg-slate-400',
          boxClass:
            'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
        };
    }
  })();

  if (phase === 'report' && (isGeneratingReport || report)) {
    return (
      <div className="space-y-6 pb-8">
        <LearningReportView
          report={
            report ||
            normalizeLearningReport(null, selectedProfile, selectedMode, transcript)
          }
          isGenerating={isGeneratingReport}
          onStartNewSession={handleStartNewSession}
          onBackToHub={() => {
            teardownAllConnections();
            onBackToHub();
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Station Banner */}
      <section
        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs transition-colors ${
          phase === 'active' ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              Estação 3 · Tutor Socrático de Cibersegurança Escolar
            </p>
            <h1
              className={`font-display font-bold text-slate-900 dark:text-slate-50 leading-tight ${
                phase === 'active' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              O Detetive Digital — Investiga, Questiona e Protege
            </h1>
            <p className="text-xs sm:text-sm font-medium text-sky-900 dark:text-sky-300">
              «{PEDAGOGICAL_MOTTO}»
            </p>
          </div>

          {phase === 'active' && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="status"
                aria-live="polite"
                data-testid="tutor-activity-status"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold ${statusMeta.boxClass}`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${statusMeta.dotClass}`} aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Pre-Session Setup */}
      {phase === 'setup' && (
        <div className="space-y-6">
          {/* Mandatory Pre-Session Privacy Notice */}
          <section
            aria-labelledby="privacy-guard-heading"
            data-testid="pre-session-privacy-notice"
            className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5"
          >
            <ShieldAlert
              className="w-6 h-6 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h2
                id="privacy-guard-heading"
                className="text-base font-display font-bold text-amber-950 dark:text-amber-200"
              >
                {PRIVACY_NOTICE_TITLE}
              </h2>
              <p className="text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed">
                {PRIVACY_NOTICE_BODY}
              </p>
            </div>
          </section>

          {/* Profile & Mode Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section
              aria-labelledby="profile-select-heading"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="space-y-1">
                <h2
                  id="profile-select-heading"
                  className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
                >
                  1. Seleciona o teu perfil escolar
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  O Detetive Digital adapta a linguagem, os exemplos e a dificuldade ao teu papel na escola.
                </p>
              </div>

              <div className="space-y-3" role="group" aria-label="Perfil do utilizador">
                {DETETIVE_PROFILES.map((profile) => {
                  const isSelected = selectedProfile === profile.id;
                  const Icon =
                    profile.id === 'aluno'
                      ? GraduationCap
                      : profile.id === 'professor'
                        ? UserCheck
                        : Briefcase;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedProfile(profile.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        isSelected
                          ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-600 dark:border-sky-500'
                          : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isSelected
                            ? 'text-sky-700 dark:text-sky-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-50">
                          {profile.label}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {profile.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section
              aria-labelledby="mode-select-heading"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="space-y-1">
                <h2
                  id="mode-select-heading"
                  className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
                >
                  2. Escolhe o modo de interação
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Voz em tempo real (com ligação segura) ou texto com análise visual opcional de ecrã.
                </p>
              </div>

              <div className="space-y-3" role="group" aria-label="Modos de interação">
                {DETETIVE_MODES.map((mode) => {
                  const isSelected = selectedMode === mode.id;
                  const Icon =
                    mode.id === 'exploracao'
                      ? Search
                      : mode.id === 'desafio'
                        ? Compass
                        : ShieldCheck;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedMode(mode.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        isSelected
                          ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-600 dark:border-sky-500'
                          : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isSelected
                            ? 'text-sky-700 dark:text-sky-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-50">
                          {mode.label}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {mode.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Launch Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Configuração selecionada:{' '}
                <strong className="text-slate-900 dark:text-slate-50">{activeProfileInfo.label}</strong> ·{' '}
                <strong className="text-slate-900 dark:text-slate-50">{activeModeInfo.label}</strong>.{' '}
                O tutor faz uma pergunta de cada vez e nunca revela a solução de imediato.
              </span>
            </div>

            <button
              type="button"
              onClick={handleStartSession}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Iniciar sessão</span>
            </button>
          </div>
        </div>
      )}

      {/* Active Investigation Workspace */}
      {phase === 'active' && (
        <div className="space-y-5">
          {/* Controls Bar */}
          <section
            aria-label="Controlos da sessão"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:flex-wrap lg:items-center justify-between gap-3 shadow-xs"
          >
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-2.5 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => void handleToggleMicrophone()}
                disabled={tutorState === 'unavailable' || transport !== 'live_voice'}
                aria-pressed={isMicActive}
                title={
                  tutorState === 'connecting' || transport === 'none'
                    ? 'A aguardar ligação de voz em tempo real...'
                    : transport === 'text_fallback'
                      ? 'O microfone só está disponível no modo de voz em tempo real.'
                      : 'Ativar ou desativar o microfone'
                }
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isMicActive
                    ? 'bg-emerald-700 dark:bg-emerald-600 border-emerald-700 dark:border-emerald-500 text-white hover:bg-emerald-800'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {isMicActive ? (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Desativar microfone</span>
                  </>
                ) : (
                  <>
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                    <span>Ativar microfone</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => void handleToggleScreenShare()}
                disabled={!screenShareSupported || tutorState === 'unavailable'}
                aria-pressed={isScreenSharing}
                title={
                  !screenShareSupported
                    ? 'A partilha de ecrã não é suportada neste navegador.'
                    : 'Partilhar ecrã para análise visual com dados simulados'
                }
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50 disabled:cursor-not-allowed ${
                  isScreenSharing
                    ? 'bg-sky-700 dark:bg-sky-600 border-sky-700 dark:border-sky-500 text-white hover:bg-sky-800'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {isScreenSharing ? (
                  <>
                    <MonitorOff className="w-4 h-4" aria-hidden="true" />
                    <span>Terminar partilha de ecrã</span>
                  </>
                ) : (
                  <>
                    <Monitor className="w-4 h-4" aria-hidden="true" />
                    <span>Iniciar partilha de ecrã</span>
                  </>
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => void handleImageFileChange(e)}
                className="sr-only"
                aria-label="Anexar captura de ecrã simulada para análise"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={tutorState === 'unavailable' || tutorState === 'processing'}
                title="Enviar temporariamente uma captura de ecrã (sem dados pessoais reais)"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                <span>Anexar captura</span>
              </button>

              <button
                type="button"
                onClick={() => textInputRef.current?.focus()}
                disabled={tutorState === 'unavailable'}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Interagir por texto</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleEndSession()}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-700 dark:bg-rose-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-rose-800 dark:hover:bg-rose-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
            >
              <PhoneOff className="w-4 h-4" aria-hidden="true" />
              <span>Terminar sessão</span>
            </button>
          </section>

          {/* Banners for Mode Fallback / Unavailable / Media Notice */}
          {statusBanner && tutorState !== 'unavailable' && (
            <div
              role="status"
              data-testid="detetive-fallback-banner"
              className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-sm text-amber-950 dark:text-amber-200 flex items-center gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{statusBanner}</span>
            </div>
          )}

          {mediaNotice && (
            <div
              role="status"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-4 py-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
            >
              {mediaNotice}
            </div>
          )}

          {unavailableMessage && tutorState === 'unavailable' && (
            <div
              role="alert"
              data-testid="detetive-unavailable-alert"
              className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-6 h-6 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="text-base font-display font-bold text-rose-950 dark:text-rose-200">
                    O Detetive Digital encontra-se temporariamente indisponível
                  </h2>
                  <p className="text-sm text-rose-900 dark:text-rose-200/90 leading-relaxed">
                    {unavailableMessage} Podes tentar ligar novamente dentro de instantes ou regressar ao Painel Principal para explorar as restantes estações.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 sm:pl-9">
                <button
                  type="button"
                  onClick={handleStartSession}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-rose-700 dark:bg-rose-600 text-white text-xs sm:text-sm font-semibold hover:bg-rose-800 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Tentar novamente</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartNewSession}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-rose-300 dark:border-rose-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-rose-900 dark:text-rose-200 hover:bg-rose-100/60"
                >
                  <span>Alterar perfil ou modo</span>
                </button>
              </div>
            </div>
          )}

          {/* Main Workspace Grid: Conversation + Optional Screen Share / Session Info */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Conversation Panel */}
            <section
              aria-label="Diálogo socrático com O Detetive Digital"
              className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-xs"
            >
              <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>
                    Modo:{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {transport === 'live_voice'
                        ? 'Voz bidirecional em tempo real'
                        : transport === 'text_fallback'
                          ? 'Texto (voz temporariamente indisponível)'
                          : 'A estabelecer ligação'}
                    </strong>
                  </span>
                </div>
                <span>
                  Perfil: <strong className="text-slate-900 dark:text-slate-100">{activeProfileInfo.label}</strong>
                </span>
              </div>

              {/* Transcript Feed */}
              <div
                data-testid="detetive-transcript"
                className="flex-1 min-h-[200px] max-h-[52dvh] sm:max-h-[340px] overflow-y-auto p-4 sm:p-5 space-y-3.5"
              >
                {transcript.length === 0 && tutorState !== 'unavailable' && (
                  <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2.5 py-6 justify-center">
                    <Loader2 className="w-4 h-4 animate-spin text-sky-700 dark:text-sky-400" aria-hidden="true" />
                    <span>O Detetive Digital está a preparar a primeira questão...</span>
                  </div>
                )}

                {transcript.map((entry) => {
                  const isUser = entry.role === 'user';
                  return (
                    <div
                      key={entry.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1 px-1">
                        {isUser ? 'Tu' : 'O Detetive Digital'} · {entry.timestamp}
                      </div>
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? 'bg-sky-700 dark:bg-sky-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {entry.text}
                      </div>
                    </div>
                  );
                })}
                <div ref={transcriptEndRef} />
              </div>

              {/* Text Composer */}
              <form
                onSubmit={handleTextFormSubmit}
                className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 space-y-3"
              >
                <label htmlFor="detetive-text-input" className="sr-only">
                  Escreve a tua resposta ou descreve uma situação fictícia
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <textarea
                    id="detetive-text-input"
                    ref={textInputRef}
                    rows={2}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    disabled={tutorState === 'unavailable' || tutorState === 'processing'}
                    placeholder="Escreve a tua resposta ou descreve uma situação (usa apenas dados fictícios)..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        void submitUserText(textInput);
                      }
                    }}
                    className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={
                      tutorState === 'unavailable' ||
                      tutorState === 'processing' ||
                      (!textInput.trim() && !isScreenSharing)
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto sm:self-stretch"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Right Sidebar: Screen Share Preview + Starter Prompts + Privacy Reminder */}
            <aside className="lg:col-span-4 space-y-4">
              {isScreenSharing && (
                <div className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 rounded-2xl p-4 space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold text-sky-800 dark:text-sky-300">
                    <span>Partilha de ecrã ativa (temporária)</span>
                    <button
                      type="button"
                      onClick={stopScreenShare}
                      className="text-rose-700 dark:text-rose-400 hover:underline min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center"
                    >
                      Parar
                    </button>
                  </div>
                  <video
                    ref={screenVideoRef}
                    muted
                    playsInline
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 aspect-video object-contain"
                  />
                  <button
                    type="button"
                    disabled={tutorState === 'processing' || tutorState === 'unavailable'}
                    onClick={() =>
                      void submitUserText(
                        'Analisa este ecrã partilhado do ponto de vista de cibersegurança escolar.',
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-xs font-semibold hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50"
                  >
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Analisar ecrã agora</span>
                  </button>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    As imagens são analisadas apenas durante a sessão e nunca são guardadas.
                  </p>
                </div>
              )}

              {starterChips.length > 0 && tutorState !== 'unavailable' && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-xs">
                  <h2 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                    Sugestões rápidas (dados simulados)
                  </h2>
                  <div className="space-y-2">
                    {starterChips.map((promptText, index) => (
                      <button
                        key={index}
                        type="button"
                        disabled={tutorState === 'processing'}
                        onClick={() => void submitUserText(promptText)}
                        className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-sky-950/50 hover:border-sky-300 dark:hover:border-sky-700 text-xs text-slate-700 dark:text-slate-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-50"
                      >
                        {promptText}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2 shadow-xs">
                <h2 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span>Lembrete de proteção de dados</span>
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Não partilhes palavras-passe, códigos MFA nem dados pessoais reais. Ao carregar em «Terminar sessão», todas as ligações de voz, microfone e ecrã são encerradas imediatamente e recebes o teu relatório pedagógico.
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
