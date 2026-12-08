import type {
  ChallengeQuestion,
  DominoService,
  MfaFactorInfo,
  MfaMechanismInfo,
} from '../logic/fortalezaTypes';

export const MFA_FACTORS: readonly MfaFactorInfo[] = [
  {
    id: 'know',
    title: 'Algo que sabes',
    examples: 'Palavra-passe ou PIN',
    description:
      'Informação secreta memorizada (ou guardada num gestor). Por si só, pode ser comprometida por reutilização ou phishing.',
  },
  {
    id: 'have',
    title: 'Algo que tens',
    examples: 'Telemóvel, aplicação autenticadora ou chave física USB/NFC',
    description:
      'Dispositivo físico sob o teu controlo que gera ou confirma um segundo sinal de verificação.',
  },
  {
    id: 'are',
    title: 'Algo que és',
    examples: 'Impressão digital ou reconhecimento facial',
    description:
      'Característica biométrica usada para desbloquear com rapidez o teu dispositivo ou validar uma passkey.',
  },
];

export const MFA_MECHANISMS: readonly MfaMechanismInfo[] = [
  {
    id: 'sms',
    name: 'Códigos enviados por SMS',
    phishingProtection: 'Baixa',
    advantages: 'Fácil de configurar e não requer instalação de aplicações adicionais.',
    limitations:
      'Pode ser intercetado em ataques de troca de cartão SIM (SIM swapping), depende da rede móvel e não impede que entregues o código num site falso.',
  },
  {
    id: 'totp',
    name: 'Aplicações autenticadoras',
    phishingProtection: 'Moderada',
    advantages:
      'Gera códigos temporários (normalmente de 30 segundos) diretamente no dispositivo, mesmo sem rede móvel.',
    limitations:
      'Embora seja mais segura do que SMS, se o utilizador digitar o código numa página fraudulenta muito parecida com a legítima, o atacante pode usá-lo de imediato.',
  },
  {
    id: 'push',
    name: 'Notificações de aprovação',
    phishingProtection: 'Moderada',
    advantages:
      'Muito cómoda: mostra um aviso no telemóvel com localização e aplicação aproximadas para aprovar ou rejeitar.',
    limitations:
      'Vulnerável à fadiga de notificações (bombardeamento de pedidos para levar o utilizador a carregar em «Aprovar» por engano ou cansaço).',
  },
  {
    id: 'security_key',
    name: 'Chaves físicas de segurança',
    phishingProtection: 'Elevada',
    advantages:
      'Dispositivo dedicado (USB/NFC) que verifica criptograficamente o endereço real do serviço antes de autenticar, bloqueando páginas falsas.',
    limitations:
      'Tem custo associado e recomenda-se configurar uma segunda chave de reserva em local seguro.',
  },
  {
    id: 'passkeys',
    name: 'Passkeys (chaves de acesso)',
    phishingProtection: 'Elevada',
    advantages:
      'Substitui a palavra-passe tradicional por criptografia associada ao domínio verdadeiro, combinada com o desbloqueio do dispositivo.',
    limitations:
      'Ainda está a ser adotada gradualmente por alguns serviços escolares e requer sincronização ou cópia de segurança segura.',
  },
];

export const DOMINO_SERVICES: readonly DominoService[] = [
  {
    id: 'email',
    name: 'Correio eletrónico',
    schoolRole: 'Recebe avisos oficiais e pedidos de reposição de acesso',
  },
  {
    id: 'moodle',
    name: 'Moodle',
    schoolRole: 'Trabalhos, testes e notas de disciplina',
  },
  {
    id: 'm365',
    name: 'Microsoft 365',
    schoolRole: 'Documentos, equipas de turma e ficheiros partilhados',
  },
  {
    id: 'social',
    name: 'Redes sociais',
    schoolRole: 'Comunicação pessoal e contacto com colegas',
  },
  {
    id: 'cloud',
    name: 'Armazenamento na nuvem',
    schoolRole: 'Cópias de segurança, fotografias e projetos',
  },
];

export const CHALLENGE_QUESTION_BANK: readonly ChallengeQuestion[] = [
  // ==========================================
  // NÍVEL 1 — INICIADO (20 questões)
  // ==========================================
  {
    id: 'ini-01',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Qual das seguintes opções fictícias representa a escolha mais robusta para proteger uma conta escolar?',
    options: [
      'Escola2025!',
      'caderno-pinheiro-farol-bussola',
      '1234567890',
      'Aluno123!',
    ],
    correctIndex: 1,
    explanation:
      'Uma frase-passe longa composta por várias palavras independentes é muito mais difícil de adivinhar do que palavras curtas com um ano e um ponto de exclamação no fim.',
    bestPractice:
      'Privilegia o comprimento e a imprevisibilidade com 4 ou mais palavras aleatórias e únicas por conta.',
  },
  {
    id: 'ini-02',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Verdadeiro ou falso: se uma palavra-passe tiver pelo menos uma maiúscula, um algarismo e um símbolo (como «Pass123!»), já é automaticamente segura.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Palavras curtas e previsíveis continuam vulneráveis mesmo quando incluem maiúsculas, algarismos e símbolos em posições habituais.',
    bestPractice:
      'Combina comprimento elevado com imprevisibilidade real, sem depender apenas de truques como trocar «a» por «@».',
  },
  {
    id: 'ini-03',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Partilha de credenciais',
    prompt:
      'Um colega pede-te a palavra-passe do teu Moodle porque se esqueceu da dele e precisa de ver o enunciado de um trabalho. O que deves fazer?',
    options: [
      'Emprestar a palavra-passe apenas durante o intervalo e mudá-la na semana seguinte.',
      'Recusar educadamente a partilha e sugerir que peça apoio ao professor ou recupere o acesso próprio.',
      'Escrever a palavra-passe num papel e pedir-lhe que o rasgue depois.',
      'Enviar o teu código de autenticação por mensagem.',
    ],
    correctIndex: 1,
    explanation:
      'As credenciais são pessoais e intransmissíveis. Partilhar a conta expõe os teus dados e responsabiliza-te por ações feitas por terceiros.',
    bestPractice:
      'Nunca partilhes palavras-passe nem códigos de acesso, mesmo com colegas ou amigos próximos.',
  },
  {
    id: 'ini-04',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Autenticação multifator',
    prompt:
      'Na autenticação multifator (MFA), a combinação de uma palavra-passe com um código gerado no teu telemóvel junta quais dois fatores?',
    options: [
      'Algo que sabes + algo que tens',
      'Algo que és + algo que partilhas',
      'Dois ficheiros iguais no computador',
      'O nome da escola + o número de aluno',
    ],
    correctIndex: 0,
    explanation:
      'A palavra-passe é «algo que sabes» e o telemóvel com a aplicação autenticadora é «algo que tens».',
    bestPractice:
      'Ativa sempre um segundo fator distinto da palavra-passe nas contas de correio eletrónico e plataformas escolares.',
  },
  {
    id: 'ini-05',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Reutilização de palavras-passe',
    prompt:
      'Verdadeiro ou falso: usar a mesma palavra-passe no correio eletrónico da escola e numa rede social ajuda a não esquecer, sem aumentar o risco.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Se um dos serviços sofrer uma fuga de dados, os atacantes testam a mesma combinação de correio eletrónico e palavra-passe noutros serviços (efeito dominó).',
    bestPractice:
      'Usa uma palavra-passe única e diferente para cada conta digital.',
  },
  {
    id: 'ini-06',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Pedidos de autenticação inesperados',
    prompt:
      'Estás a jantar em casa e recebes no telemóvel uma notificação a pedir para aprovares o início de sessão na tua conta escolar. Não tentaste entrar em lado nenhum. Qual é a ação correta?',
    options: [
      'Aprovar rapidamente para a notificação desaparecer do ecrã.',
      'Rejeitar ou negar o pedido e alterar a palavra-passe dessa conta de imediato.',
      'Ignorar e desligar os dados móveis durante cinco minutos.',
      'Enviar captura de ecrã da notificação para um grupo de colegas.',
    ],
    correctIndex: 1,
    explanation:
      'Um pedido inesperado significa normalmente que outra pessoa (ou programa automático) já possui a tua palavra-passe e está a tentar concluir o acesso.',
    bestPractice:
      'Nunca aproves um pedido de autenticação que não tenhas iniciado; rejeita-o e muda logo a palavra-passe.',
  },
  {
    id: 'ini-07',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Para que serve principalmente um gestor de palavras-passe, como o Bitwarden ou o KeePassXC?',
    options: [
      'Publicar as palavras-passe na nuvem para todos os colegas usarem.',
      'Gerar e guardar de forma cifrada palavras-passe longas e únicas para cada serviço.',
      'Substituir o antivírus do computador da escola.',
      'Acelerar a ligação à rede Wi-Fi da sala de aula.',
    ],
    correctIndex: 1,
    explanation:
      'Um gestor permite criar uma palavra-passe forte e diferente para cada site sem teres de memorizar dezenas de combinações.',
    bestPractice:
      'Memoriza apenas uma frase-passe principal muito robusta para desbloquear o teu cofre de credenciais.',
  },
  {
    id: 'ini-08',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Partilha de credenciais',
    prompt:
      'Verdadeiro ou falso: os serviços técnicos oficiais da escola podem pedir-te por telefone ou mensagem o código de 6 dígitos que acabou de chegar ao teu telemóvel.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Códigos temporários de autenticação servem exclusivamente para provares a tua identidade ao iniciar sessão; nenhuma equipa técnica legítima precisa deles.',
    bestPractice:
      'Trata qualquer pedido de partilha de código MFA como tentativa de burla ou phishing.',
  },
  {
    id: 'ini-09',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Proteção da identidade digital',
    prompt:
      'Ao usar um computador partilhado na biblioteca escolar, o que deves fazer antes de te levantares da cadeira?',
    options: [
      'Fechar apenas o separador da plataforma e deixar a sessão aberta.',
      'Terminar a sessão nas contas utilizadas e evitar guardar palavras-passe no navegador.',
      'Minimizar a janela para o colega seguinte não ver.',
      'Desligar apenas o monitor.',
    ],
    correctIndex: 1,
    explanation:
      'Num equipamento partilhado, fechar apenas o separador ou desligar o monitor mantém a sessão ativa para o utilizador seguinte.',
    bestPractice:
      'Termina sempre todas as sessões em computadores partilhados e recusa guardar credenciais no navegador público.',
  },
  {
    id: 'ini-10',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Recuperação segura de contas',
    prompt:
      'Ao criares uma pergunta de segurança para recuperar uma conta, qual destas abordagens protege melhor contra quem pesquisa os teus dados públicos?',
    options: [
      'Usar o nome verdadeiro da tua escola ou da tua rua, que todos conhecem.',
      'Preferir métodos de recuperação modernos (códigos de reserva cifrados ou segundo fator) em vez de respostas óbvias.',
      'Usar a tua data de nascimento visível nas redes sociais.',
      'Colocar «1234» para ser mais rápido.',
    ],
    correctIndex: 1,
    explanation:
      'Dados pessoais como escola, data de nascimento ou nome de animais de estimação são fáceis de descobrir em perfis públicos.',
    bestPractice:
      'Configura métodos de recuperação robustos e guarda os códigos de recuperação em local seguro e privado.',
  },
  {
    id: 'ini-11',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Fugas de dados',
    prompt:
      'Verdadeiro ou falso: se uma loja ou plataforma onde tens conta sofrer uma fuga de dados, deves alterar a palavra-passe desse serviço e de qualquer outro onde tenhas usado a mesma.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. As credenciais expostas são rapidamente testadas noutros serviços; mudar logo todas as contas afetadas corta o efeito dominó.',
    bestPractice:
      'Perante uma fuga confirmada, substitui de imediato qualquer palavra-passe igual por uma única e nova.',
  },
  {
    id: 'ini-12',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Qual destas combinações fictícias deve ser evitada ao proteger uma conta escolar por ser fácil de adivinhar?',
    options: [
      'tapete-limao-farol-nuvem',
      'vento-castelo-caderno-estrela',
      'benfica1904',
      'martelo-rio-escola-livro',
    ],
    correctIndex: 2,
    explanation:
      'Nomes de clubes, datas conhecidas e palavras comuns seguidas de anos são testados nos primeiros segundos por programas automáticos.',
    bestPractice:
      'Evita referências pessoais, clubes, datas e nomes comuns; prefere quatro ou mais palavras aleatórias independentes.',
  },
  {
    id: 'ini-13',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Proteção da identidade digital',
    prompt:
      'Num computador partilhado da sala de informática, o navegador pergunta: «Guardar palavra-passe para este site?». O que deves escolher?',
    options: [
      'Selecionar «Nunca» ou «Agora não» e terminar a sessão no final da aula.',
      'Carregar em «Guardar» para entrar mais depressa na aula seguinte.',
      'Guardar apenas se estiveres atrasado para o intervalo.',
      'Deixar a sessão aberta para o colega seguinte poder usar o mesmo perfil.',
    ],
    correctIndex: 0,
    explanation:
      'Guardar credenciais num computador partilhado permite que o utilizador seguinte entre diretamente nas tuas contas.',
    bestPractice:
      'Recusa sempre guardar palavras-passe em equipamentos partilhados e termina todas as sessões ao sair.',
  },
  {
    id: 'ini-14',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Verdadeiro ou falso: apontar as palavras-passe num papel colado no monitor ou debaixo do teclado expõe a conta a qualquer pessoa que passe pela secretária.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. Bilhetes visíveis junto ao computador são uma das formas mais simples de alguém aceder às contas sem conhecimento técnico.',
    bestPractice:
      'Nunca deixes credenciais escritas em papéis visíveis; utiliza um gestor cifrado ou memoriza frases-passe robustas.',
  },
  {
    id: 'ini-15',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Autenticação multifator',
    prompt:
      'Qual dos seguintes exemplos representa o fator biométrico («algo que és») na autenticação?',
    options: [
      'Um código de 6 dígitos enviado por SMS',
      'Uma frase-passe de quatro palavras',
      'Uma chave física ligada por USB',
      'A impressão digital ou o reconhecimento facial no teu equipamento',
    ],
    correctIndex: 3,
    explanation:
      'Características físicas únicas do utilizador, como a impressão digital ou o rosto, correspondem ao fator «algo que és».',
    bestPractice:
      'Combina desbloqueio biométrico local do equipamento com palavras-passe fortes e segundo fator nas contas principais.',
  },
  {
    id: 'ini-16',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Partilha de credenciais',
    prompt:
      'Recebes uma mensagem inesperada numa rede social a prometer um prémio escolar se introduzires o teu e-mail e palavra-passe numa página externa. Como procedes?',
    options: [
      'Introduzes uma palavra-passe parecida para ver se funciona.',
      'Envias os dados depressa antes que o prazo termine.',
      'Ignoras o pedido, não clicas na hiperligação e avisas um professor ou encarregado de educação.',
      'Partilhas a hiperligação no grupo da turma.',
    ],
    correctIndex: 2,
    explanation:
      'Promessas de prémios com pedido imediato de credenciais fora do portal oficial são tentativas típicas de phishing.',
    bestPractice:
      'Desconfia de ofertas inesperadas que pedem palavras-passe e confirma sempre pelos canais oficiais da escola.',
  },
  {
    id: 'ini-17',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Verdadeiro ou falso: quanto mais curta for uma palavra-passe (por exemplo, 5 ou 6 caracteres), mais difícil é para um programa automático descobri-la.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Palavras-passe curtas têm muito poucas combinações possíveis e podem ser testadas em segundos ou minutos.',
    bestPractice:
      'Adota palavras-passe ou frases-passe longas, idealmente com 14 ou mais caracteres.',
  },
  {
    id: 'ini-18',
    difficulty: 'iniciado',
    format: 'escolha_multipla',
    topic: 'Reutilização de palavras-passe',
    prompt:
      'Se utilizares exatamente a mesma palavra-passe em cinco plataformas diferentes e uma delas sofrer uma invasão, quantas das tuas contas ficam em risco imediato?',
    options: [
      'Apenas a conta onde ocorreu a invasão.',
      'Todas as cinco contas que partilham a mesma palavra-passe.',
      'Nenhuma, desde que desligues o monitor.',
      'Apenas as contas abertas ao fim de semana.',
    ],
    correctIndex: 1,
    explanation:
      'Quando uma palavra-passe é reutilizada, a exposição numa única plataforma compromete automaticamente todas as outras onde foi usada.',
    bestPractice:
      'Cria uma palavra-passe distinta para cada serviço escolar ou pessoal.',
  },
  {
    id: 'ini-19',
    difficulty: 'iniciado',
    format: 'decisao',
    topic: 'Proteção da identidade digital',
    prompt:
      'Precisas de ir buscar um livro à secretaria e vais deixar o computador da aula desbloqueado durante alguns minutos. Qual é o procedimento correto?',
    options: [
      'Baixar o brilho do ecrã ao mínimo.',
      'Minimizar apenas a janela do correio eletrónico.',
      'Pedir ao colega do lado para olhar pelo computador.',
      'Bloquear o ecrã do computador antes de te levantares da cadeira.',
    ],
    correctIndex: 3,
    explanation:
      'Deixar a sessão desbloqueada permite a qualquer pessoa aceder às tuas contas ou enviar mensagens em teu nome em segundos.',
    bestPractice:
      'Bloqueia sempre o computador (por exemplo, Windows + L ou Ctrl + Cmd + Q) sempre que te ausentares.',
  },
  {
    id: 'ini-20',
    difficulty: 'iniciado',
    format: 'verdadeiro_falso',
    topic: 'Recuperação segura de contas',
    prompt:
      'Verdadeiro ou falso: manter um método de recuperação atualizado (como um e-mail secundário seguro ou códigos de reserva guardados) ajuda a recuperar a conta se perderes o acesso.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. Sem métodos de recuperação válidos e atualizados, a perda de um telemóvel ou o esquecimento da palavra-passe pode bloquear permanentemente a conta.',
    bestPractice:
      'Verifica periodicamente os contactos de recuperação da tua conta e guarda os códigos de reserva em local seguro.',
  },

  // ==========================================
  // NÍVEL 2 — INTERMÉDIO (20 questões)
  // ==========================================
  {
    id: 'med-01',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Autenticação multifator',
    prompt:
      'Entre os seguintes mecanismos de segundo fator, qual oferece maior resistência contra páginas falsas criadas para enganar o utilizador (phishing)?',
    options: [
      'Código enviado por SMS',
      'Código de 6 dígitos numa aplicação autenticadora',
      'Chave física de segurança ou Passkey vinculada ao domínio real',
      'Pergunta secreta com nome do animal de estimação',
    ],
    correctIndex: 2,
    explanation:
      'Chaves físicas (FIDO2) e Passkeys validam criptograficamente o endereço real do site antes de responder, recusando páginas fraudulentas.',
    bestPractice:
      'Sempre que possível, utiliza Passkeys ou chaves físicas de segurança nas contas mais críticas.',
  },
  {
    id: 'med-02',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Pedidos de autenticação inesperados',
    prompt:
      'Durante uma aula, recebes cinco notificações seguidas de aprovação MFA no telemóvel em menos de dois minutos. O que está provavelmente a acontecer e como deves reagir?',
    options: [
      'É uma atualização do sistema; aprovas a quinta para parar de tocar.',
      'É um ataque de fadiga de notificações: alguém tem a tua palavra-passe. Rejeitas tudo, mudas a palavra-passe e avisas a equipa técnica.',
      'Colocas o telemóvel em silêncio e não fazes mais nada.',
      'Partilhas o código com um colega para confirmar se a conta funciona.',
    ],
    correctIndex: 1,
    explanation:
      'O envio repetido de pedidos procura vencer pelo cansaço para que aproves por distração. Prova também que a tua palavra-passe já foi comprometida.',
    bestPractice:
      'Rejeita todos os pedidos não solicitados e altera imediatamente a palavra-passe da conta visada.',
  },
  {
    id: 'med-03',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Autenticação multifator',
    prompt:
      'Verdadeiro ou falso: todos os métodos de autenticação multifator (como SMS, aplicações autenticadoras e passkeys) oferecem exatamente o mesmo nível de proteção contra phishing.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Códigos SMS e TOTP podem ser reencaminhados em tempo real se forem introduzidos numa página falsa; já chaves físicas e passkeys verificam o domínio legítimo.',
    bestPractice:
      'Verifica sempre o endereço antes de autenticar e prefere métodos resistentes a phishing quando disponíveis.',
  },
  {
    id: 'med-04',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Fugas de dados',
    prompt:
      'Porque é que o correio eletrónico principal da escola ou pessoal merece uma proteção ainda mais rigorosa do que outras contas?',
    options: [
      'Porque ocupa mais espaço em disco no computador.',
      'Porque quase todos os outros serviços enviam hiperligações de reposição de palavra-passe para esse correio eletrónico.',
      'Porque funciona sem palavra-passe dentro da escola.',
      'Porque permite acelerar o Moodle.',
    ],
    correctIndex: 1,
    explanation:
      'Quem controlar o teu correio eletrónico pode pedir a redefinição de acesso a dezenas de outras contas ligadas a esse endereço.',
    bestPractice:
      'Protege o correio eletrónico com uma frase-passe longa exclusiva e MFA ativo.',
  },
  {
    id: 'med-05',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Um docente precisa de gerir 25 contas diferentes entre plataformas escolares, formação e serviços pessoais. Qual é a prática mais equilibrada e segura?',
    options: [
      'Usar a mesma palavra-passe base mudando apenas o número no final (ex.: Turma1, Turma2).',
      'Anotar todas num documento aberto no ambiente de trabalho chamado «Passwords.docx».',
      'Usar um gestor de palavras-passe cifrado (como Bitwarden ou KeePassXC) protegido por uma frase-passe principal forte e MFA.',
      'Deixar a sessão aberta indefinidamente em todos os computadores da sala dos professores.',
    ],
    correctIndex: 2,
    explanation:
      'Variar apenas um dígito no fim é facilmente previsível e ficheiros em texto simples no ambiente de trabalho ficam expostos a qualquer acesso.',
    bestPractice:
      'Centraliza credenciais únicas num gestor de palavras-passe cifrado e protege o próprio cofre com MFA.',
  },
  {
    id: 'med-06',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Verdadeiro ou falso: alterar apenas a letra «a» para «@» e acrescentar o ano atual no fim de uma palavra comum (ex.: «P@ssword2025») cria uma palavra-passe imprevisível.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Substituições previsíveis e anos no final são regras padrão incluídas nos dicionários usados em tentativas automatizadas.',
    bestPractice:
      'Escolhe palavras aleatórias sem ligação entre si ou caracteres gerados aleatoriamente.',
  },
  {
    id: 'med-07',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Reutilização de palavras-passe',
    prompt:
      'Um serviço de jogos online onde um aluno se registou há dois anos sofreu uma fuga de dados. Que técnica costumam os atacantes usar a seguir contra o Moodle ou redes sociais?',
    options: [
      'Credential stuffing — testar automaticamente o mesmo e-mail e palavra-passe noutras plataformas.',
      'Substituir o teclado do computador da escola.',
      'Apagar os ficheiros da biblioteca local sem acesso à conta.',
      'Pedir autorização ao diretor da escola.',
    ],
    correctIndex: 0,
    explanation:
      'O credential stuffing automatiza o teste de pares e-mail/palavra-passe roubados em milhares de serviços distintos.',
    bestPractice:
      'Elimina a reutilização de palavras-passe para que uma fuga externa nunca abra outras contas.',
  },
  {
    id: 'med-08',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Partilha de credenciais',
    prompt:
      'Uma mensagem aparentemente da administração pede ao pessoal não docente para confirmar a palavra-passe do Microsoft 365 numa hiperligação por causa de «manutenção urgente do servidor». Qual é a melhor decisão?',
    options: [
      'Introduzir os dados na hiperligação antes que a conta seja bloqueada.',
      'Não clicar na hiperligação nem introduzir credenciais; confirmar diretamente pelo canal oficial ou portal conhecido.',
      'Responder ao remetente a enviar apenas a primeira metade da palavra-passe.',
      'Reencaminhar o pedido para todos os professores confirmarem.',
    ],
    correctIndex: 1,
    explanation:
      'Mensagens com urgência artificial a pedir confirmação de credenciais por hiperligação são sinais clássicos de phishing.',
    bestPractice:
      'Acede aos serviços digitando o endereço oficial ou através de favoritos confiáveis e confirma pedidos suspeitos por outra via.',
  },
  {
    id: 'med-09',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Recuperação segura de contas',
    prompt:
      'Ao ativar a autenticação multifator com aplicação autenticadora, o sistema apresenta «códigos de recuperação de uso único». O que deves fazer com eles?',
    options: [
      'Ignorá-los porque nunca serão necessários.',
      'Guardá-los num cofre de gestor de palavras-passe ou impressos em local físico seguro para emergências.',
      'Colocá-los num comentário privado nas redes sociais.',
      'Partilhá-los com três amigos para o caso de perderes o telemóvel.',
    ],
    correctIndex: 1,
    explanation:
      'Se perderes ou avariares o telemóvel, os códigos de reserva evitam que fiques permanentemente bloqueado fora da tua própria conta.',
    bestPractice:
      'Guarda os códigos de recuperação em local seguro, privado e separado do telemóvel principal.',
  },
  {
    id: 'med-10',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Proteção da identidade digital',
    prompt:
      'Verdadeiro ou falso: se o computador estiver configurado para iniciar sessão automaticamente sem pedir desbloqueio ao regressar da suspensão, outra pessoa na sala pode aceder às sessões abertas sem saber a palavra-passe.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. A proteção lógica da conta começa no bloqueio do próprio equipamento quando te ausentas, mesmo por pouco tempo.',
    bestPractice:
      'Bloqueia sempre o ecrã ao ausentar-te da secretária e ativa bloqueio automático rápido.',
  },
  {
    id: 'med-11',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Autenticação multifator',
    prompt:
      'Recebes um código por SMS para iniciar sessão, mas preferes aumentar o nível de proteção da tua conta escolar. Que alteração traz maior melhoria?',
    options: [
      'Mudar para uma aplicação autenticadora ou, se disponível, uma chave física / Passkey.',
      'Desativar o MFA para entrar mais depressa.',
      'Usar o mesmo código SMS duas vezes.',
      'Mudar apenas a cor de fundo do perfil.',
    ],
    correctIndex: 0,
    explanation:
      'Aplicações autenticadoras reduzem o risco associado à rede móvel (SIM swapping), e passkeys ou chaves físicas protegem ainda melhor contra phishing.',
    bestPractice:
      'Substitui SMS por aplicação autenticadora, chave física ou passkey sempre que a plataforma o permita.',
  },
  {
    id: 'med-12',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Ao criar uma conta escolar nova, a plataforma exige pelo menos 12 caracteres sem proibir espaços ou hífenes. Qual destas estratégias equilibra melhor facilidade de escrita e robustez?',
    options: [
      'Repetir o teu primeiro nome três vezes seguidas.',
      'Escrever «123456789012» por cumprir os 12 caracteres.',
      'Criar uma frase-passe longa de 4 ou 5 palavras aleatórias independentes ou gerada por gestor.',
      'Juntar o nome da escola com a tua turma atual.',
    ],
    correctIndex: 2,
    explanation:
      'Frases-passe com várias palavras aleatórias aumentam muito o comprimento sem exigir padrões óbvios ou repetições.',
    bestPractice:
      'Sempre que criares uma credencial memorizável, escolhe quatro ou mais palavras sem relação entre si.',
  },
  {
    id: 'med-13',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Autenticação multifator',
    prompt:
      'Por que razão os códigos de verificação enviados por SMS são considerados menos seguros do que uma aplicação autenticadora?',
    options: [
      'Podem ser intercetados por troca fraudulenta de cartão SIM (SIM swapping) e dependem da rede móvel.',
      'Porque os códigos SMS têm sempre 20 letras maiúsculas.',
      'Porque só funcionam quando o computador está desligado.',
      'Porque o SMS cifra automaticamente o disco rígido.',
    ],
    correctIndex: 0,
    explanation:
      'A rede telefónica pode ser explorada por transferência indevida de número (SIM swapping) ou interceção de mensagens, ao contrário das chaves locais da aplicação autenticadora.',
    bestPractice:
      'Dá preferência a aplicações autenticadoras, chaves físicas ou passkeys em vez de códigos por SMS.',
  },
  {
    id: 'med-14',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Verdadeiro ou falso: como um gestor de palavras-passe preenche automaticamente os dados apenas quando o domínio real corresponde ao guardado, também ajuda a detetar páginas falsas (phishing).',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. Se o gestor não sugerir o preenchimento automático num site que parece oficial, é um forte sinal de que o endereço é fraudulento.',
    bestPractice:
      'Usa o preenchimento automático do gestor e desconfia de imediato se o mesmo não reconhecer a página.',
  },
  {
    id: 'med-15',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Fugas de dados',
    prompt:
      'Recebes uma notificação fidedigna de que um serviço educativo antigo onde te registaste com o e-mail escolar sofreu uma fuga de dados. Não tens certeza se reutilizaste essa palavra-passe noutras contas. Qual é a resposta mais prudente?',
    options: [
      'Apagar apenas a aplicação do telemóvel sem alterar credenciais.',
      'Alterar somente a fotografia de perfil da conta.',
      'Criar uma nova conta no mesmo serviço usando a mesma palavra-passe.',
      'Alterar a palavra-passe desse serviço, substituir qualquer outra conta que possa usar a mesma e confirmar que o MFA está ativo.',
    ],
    correctIndex: 3,
    explanation:
      'Na dúvida sobre reutilização, deves cortar o risco de efeito dominó alterando todas as contas potencialmente ligadas e garantindo MFA ativo.',
    bestPractice:
      'Perante fugas de dados, renova credenciais potencialmente repetidas e verifica a ativação do segundo fator.',
  },
  {
    id: 'med-16',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Proteção da identidade digital',
    prompt:
      'Que precaução ajuda a proteger as tuas contas escolares quando precisas de aceder a materiais a partir de uma rede Wi-Fi pública?',
    options: [
      'Desativar o segundo fator para acelerar a ligação.',
      'Confirmar ligações cifradas (HTTPS), evitar operações críticas sem necessidade ou usar dados móveis / ligação segura da escola.',
      'Aceitar qualquer aviso de certificado de segurança inválido sem ler.',
      'Deixar as contas abertas em todas as janelas para não voltar a digitar a palavra-passe.',
    ],
    correctIndex: 1,
    explanation:
      'Em redes públicas partilhadas, ligações não cifradas ou certificados manipulados aumentam o risco de interceção de tráfego ou sessões.',
    bestPractice:
      'Evita iniciar sessões sensíveis em redes abertas desconhecidas; prefere ligação móvel pessoal ou rede escolar segura.',
  },
  {
    id: 'med-17',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Reutilização de palavras-passe',
    prompt:
      'Verdadeiro ou falso: alterar apenas o ano no final de uma mesma palavra-passe (por exemplo, «Escola2024!», «Escola2025!», «Escola2026!») impede eficazmente que atacantes deduzam a nova combinação após uma fuga.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Quando uma variante é conhecida, regras automáticas testam imediatamente anos adjacentes e pequenas variações no fim ou no início.',
    bestPractice:
      'Cada nova palavra-passe deve ser totalmente independente da anterior, sem incrementos de números ou anos.',
  },
  {
    id: 'med-18',
    difficulty: 'intermedio',
    format: 'decisao',
    topic: 'Pedidos de autenticação inesperados',
    prompt:
      'Ao pesquisar o portal da escola num motor de busca, abres um resultado patrocinado cujo endereço é «portalescolar-acesso.net» em vez do domínio oficial da escola. O que deves fazer?',
    options: [
      'Fechar o separador sem introduzir quaisquer dados e aceder apenas pelo endereço oficial guardado nos favoritos.',
      'Introduzir a palavra-passe uma vez para confirmar se funciona.',
      'Testar uma palavra-passe inventada cinco vezes seguidas.',
      'Continuar porque as cores e o logótipo parecem iguais aos da escola.',
    ],
    correctIndex: 0,
    explanation:
      'Páginas falsas imitam perfeitamente o aspeto visual e usam anúncios em motores de busca para capturar credenciais em domínios parecidos.',
    bestPractice:
      'Guarda os portais escolares oficiais nos favoritos e verifica sempre o domínio exato na barra de endereços.',
  },
  {
    id: 'med-19',
    difficulty: 'intermedio',
    format: 'escolha_multipla',
    topic: 'Partilha de credenciais',
    prompt:
      'Um professor vai estar ausente e precisa que um colega aceda temporariamente aos materiais de uma turma no Moodle. Qual é a abordagem correta?',
    options: [
      'Enviar o nome de utilizador e a palavra-passe pessoal por correio eletrónico.',
      'Deixar a palavra-passe escrita num papel na sala dos professores.',
      'Pedir à coordenação ou administração da plataforma para conceder permissões na disciplina à conta individual do colega.',
      'Deixar a sessão aberta num computador da biblioteca.',
    ],
    correctIndex: 2,
    explanation:
      'As plataformas educativas permitem delegar acesso por permissões em contas individuais sem partilhar credenciais pessoais.',
    bestPractice:
      'Utiliza sempre contas nominais e delegação oficial de permissões em vez de partilhar palavras-passe.',
  },
  {
    id: 'med-20',
    difficulty: 'intermedio',
    format: 'verdadeiro_falso',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Verdadeiro ou falso: se utilizares um gestor de palavras-passe, basta definir «123456» como frase-passe principal do cofre porque as restantes credenciais já estão guardadas lá dentro.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. A frase-passe principal protege todo o cofre cifrado; se for fraca, todas as credenciais guardadas ficam expostas caso alguém aceda ao cofre.',
    bestPractice:
      'Protege o cofre do gestor com uma frase-passe principal longa, única e acompanhada de MFA.',
  },

  // ==========================================
  // NÍVEL 3 — AVANÇADO (20 questões)
  // ==========================================
  {
    id: 'ava-01',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Autenticação multifator',
    prompt:
      'Abres uma página que parece exatamente igual ao portal do Microsoft 365 da escola. Introduzes o teu e-mail, a tua palavra-passe e o código da aplicação autenticadora, mas a página volta a pedir tudo de novo. O que pode estar a acontecer?',
    options: [
      'Apenas lentidão normal da Internet; voltas a introduzir outro código.',
      'Um ataque de phishing intermediário (proxy) que captura a palavra-passe, o código temporário e o cookie de sessão em tempo real.',
      'O teclado alterou automaticamente para letras maiúsculas.',
      'O gestor de palavras-passe bloqueou o acesso sem motivo.',
    ],
    correctIndex: 1,
    explanation:
      'Páginas intermediárias de phishing conseguem recolher palavra-passe e códigos temporários (SMS/TOTP) em tempo real e roubar a sessão já autenticada.',
    bestPractice:
      'Verifica o endereço real no navegador e usa passkeys ou chaves físicas que recusam autenticar domínios falsos.',
  },
  {
    id: 'ava-02',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Proteção da identidade digital',
    prompt:
      'Qual é a vantagem decisiva de uma Passkey em comparação com uma palavra-passe longa combinada com SMS?',
    options: [
      'Pode ser partilhada facilmente por mensagem de texto com colegas.',
      'Está ligada criptograficamente ao endereço legítimo do serviço e não pode ser reutilizada nem entregue por engano num site falso.',
      'Dispensa qualquer bloqueio do telemóvel ou computador.',
      'Funciona escrevendo apenas o primeiro nome.',
    ],
    correctIndex: 1,
    explanation:
      'As passkeys assinam um desafio único para o domínio exato onde foram criadas, anulando a reutilização e os sites falsos de phishing.',
    bestPractice:
      'Adota passkeys nos serviços compatíveis e garante cópia de segurança segura da tua conta principal.',
  },
  {
    id: 'ava-03',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Fugas de dados',
    prompt:
      'Suspeitas que a tua conta de correio eletrónico institucional foi acedida por terceiros porque encontraste mensagens enviadas que não escreveste e regras de reencaminhamento desconhecidas. Qual é a sequência de resposta mais completa?',
    options: [
      'Apagar apenas as mensagens enviadas e continuar a trabalhar normalmente.',
      'Mudar a palavra-passe para uma única e longa, encerrar todas as sessões ativas, rever regras de reencaminhamento, verificar métodos MFA e comunicar à equipa responsável da escola.',
      'Criar uma segunda conta igual com a mesma palavra-passe.',
      'Desinstalar o leitor de PDF e reiniciar o computador.',
    ],
    correctIndex: 1,
    explanation:
      'Um atacante pode deixar regras de reencaminhamento ou sessões abertas para manter acesso mesmo depois de mudares a palavra-passe.',
    bestPractice:
      'Após suspeita de intrusão, renova credenciais, revoga sessões ativas, audita regras de correio e alerta o suporte oficial.',
  },
  {
    id: 'ava-04',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Autenticação multifator',
    prompt:
      'Verdadeiro ou falso: ativar autenticação multifator garante 100% de proteção contra qualquer tipo de ataque digital, mesmo que partilhes o código ou aproves pedidos por distração.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Nenhum mecanismo oferece garantia absoluta. O MFA reduz drasticamente o risco, mas pode ser contornado se o utilizador aprovar pedidos falsos ou entregar códigos.',
    bestPractice:
      'Combina MFA robusto com vigilância crítica perante pedidos inesperados e higiene de dispositivo.',
  },
  {
    id: 'ava-05',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Se guardares as tuas credenciais num gestor local como o KeePassXC, que cuidado adicional protege contra a perda total do ficheiro da base de dados em caso de avaria do computador?',
    options: [
      'Deixar a base de dados sem palavra-passe principal para ser mais fácil recuperar.',
      'Manter cópias de segurança regulares do ficheiro cifrado em suporte separado e seguro, sem guardar a frase-passe principal junto.',
      'Enviar o ficheiro e a frase-passe principal no mesmo e-mail para ti próprio.',
      'Substituir o ficheiro por uma folha de cálculo sem proteção.',
    ],
    correctIndex: 1,
    explanation:
      'Como o ficheiro do KeePassXC é guardado localmente, uma avaria sem cópia de segurança pode impedir o acesso às contas; o ficheiro cifrado pode ser copiado em segurança mantendo a frase-passe principal separada.',
    bestPractice:
      'Mantém cópias de segurança seguras do cofre e nunca guardes a chave principal junto da cópia.',
  },
  {
    id: 'ava-06',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Pedidos de autenticação inesperados',
    prompt:
      'Recebes uma chamada telefónica convincente de alguém que diz ser do apoio informático a resolver um erro na tua conta Microsoft 365 e pede-te para indicares «o número que aparece no teu ecrã» para confirmar o pedido de aprovação. Como procedes?',
    options: [
      'Indicas o número porque foi a pessoa que te ligou primeiro e sabe o teu nome.',
      'Recusas imediatamente, desligas a chamada e confirmas a autenticidade apenas através do contacto oficial da escola.',
      'Aprovas a notificação primeiro e só depois perguntas o nome completo do técnico.',
      'Envias o código por e-mail para ficar registado.',
    ],
    correctIndex: 1,
    explanation:
      'Trata-se de engenharia social combinada com um pedido MFA iniciado pelo atacante: confirmar o número conclui a entrada do atacante na tua conta.',
    bestPractice:
      'Nunca confirmes números de aprovação nem códigos em chamadas recebidas; inicia tu o contacto pelo canal oficial.',
  },
  {
    id: 'ava-07',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Reutilização de palavras-passe',
    prompt:
      'Porque é que criar «famílias de palavras-passe» por padrão (ex.: «Moodle-Escola25!», «Email-Escola25!», «Nuvem-Escola25!») continua a ser arriscado após uma fuga de dados?',
    options: [
      'Porque os computadores não aceitam hífenes em todos os meses do ano.',
      'Porque após conhecer uma palavra-passe exposta, atacantes humanos e algoritmos identificam facilmente o prefixo ou padrão e deduzem as restantes.',
      'Porque ocupa demasiada memória RAM no telemóvel.',
      'Porque impede o funcionamento do segundo fator.',
    ],
    correctIndex: 1,
    explanation:
      'Padrões previsíveis ligados ao nome de cada serviço são rapidamente decifrados quando uma das variantes aparece numa fuga.',
    bestPractice:
      'Gera palavras-passe totalmente independentes entre si para cada serviço, sem fórmulas previsíveis.',
  },
  {
    id: 'ava-08',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Recuperação segura de contas',
    prompt:
      'Verdadeiro ou falso: se uma conta secundária antiga (que não usas há anos) servir de e-mail de recuperação para a tua conta principal atual, comprometer essa conta antiga pode dar acesso à conta principal.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. A cadeia de segurança é tão forte quanto o elo mais fraco: uma conta de recuperação esquecida, sem MFA e com palavra-passe antiga é uma porta de entrada indireta.',
    bestPractice:
      'Audita periodicamente endereços e números de recuperação, removendo contas obsoletas ou desprotegidas.',
  },
  {
    id: 'ava-09',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Um serviço antigo da escola não aceita passkeys e obriga a uma palavra-passe entre 12 e 20 caracteres. Qual destas opções equilibra melhor robustez e proteção?',
    options: [
      'Uma frase-passe ou combinação aleatória de 16+ caracteres gerada por gerador seguro / gestor e usada só nesse serviço.',
      'O nome completo da disciplina com «2025!» no fim.',
      'A mesma palavra-passe que usas no telemóvel pessoal.',
      'Uma sequência repetida como «AbcdAbcd1234!» para cumprir os 13 caracteres.',
    ],
    correctIndex: 0,
    explanation:
      'Quando apenas há palavras-passe, maximizar o comprimento aleatório e garantir exclusividade total para aquele serviço é a defesa mais eficaz.',
    bestPractice:
      'Adapta o tamanho ao máximo razoável permitido pelo serviço usando sempre aleatoriedade real.',
  },
  {
    id: 'ava-10',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Proteção da identidade digital',
    prompt:
      'Ao usar «Iniciar sessão com» uma conta principal em aplicações de terceiros desconhecidas, que risco de segurança deve ser avaliado primeiro?',
    options: [
      'Se o logótipo da aplicação tem boa resolução.',
      'Que permissões de acesso aos teus dados ou correio estão a ser pedidas e se a aplicação é legítima e necessária.',
      'Se a aplicação muda a língua do teclado.',
      'Se o ecrã tem brilho automático ligado.',
    ],
    correctIndex: 1,
    explanation:
      'Autorizar aplicações maliciosas ou excessivamente permissivas (tokens OAuth) pode conceder acesso contínuo aos teus ficheiros ou correio mesmo sem saberem a tua palavra-passe.',
    bestPractice:
      'Lê sempre as permissões solicitadas, recusa acessos excessivos e revê periodicamente as aplicações ligadas à tua conta.',
  },
  {
    id: 'ava-11',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Partilha de credenciais',
    prompt:
      'Verdadeiro ou falso: na secretaria ou numa equipa docente, quando várias pessoas precisam de aceder à mesma plataforma institucional, é mais seguro usar uma única conta partilhada com a mesma palavra-passe do que contas nominais individuais com permissões adequadas.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Contas partilhadas impedem saber quem realizou cada ação, dificultam a revogação de acessos quando alguém sai da equipa e aumentam a exposição das credenciais.',
    bestPractice:
      'Cada pessoa deve aceder com a sua conta individual nominal, com o mínimo de privilégios necessários e MFA ativo.',
  },
  {
    id: 'ava-12',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Autenticação multifator',
    prompt:
      'Em serviços compatíveis com chaves físicas FIDO2/WebAuthn, o que acontece se um utilizador tentar autenticar-se num domínio falso parecido com o oficial (ex.: «micros0ft-escola.com»)?',
    options: [
      'A chave física recusa responder ao desafio porque a origem criptográfica não coincide com o domínio oficial registado.',
      'A chave física envia automaticamente a palavra-passe por SMS.',
      'O navegador corrige o domínio falso para o verdadeiro.',
      'A chave física desativa o segundo fator para facilitar o acesso.',
    ],
    correctIndex: 0,
    explanation:
      'O protocolo FIDO2/WebAuthn assina a resposta vinculada à origem exata verificada pelo navegador, bloqueando ataques de phishing baseados em domínios falsos.',
    bestPractice:
      'Privilegia autenticação FIDO2/WebAuthn (passkeys ou chaves físicas) em contas administrativas e docentes.',
  },
  {
    id: 'ava-13',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Proteção da identidade digital',
    prompt:
      'No registo de atividade da tua conta escolar aparece um início de sessão bem-sucedido de madrugada a partir de outro país, sem que tenhas visto qualquer pedido MFA. Que hipótese técnica deve ser investigada primeiro?',
    options: [
      'O relógio do computador da sala estava adiantado cinco minutos.',
      'O ecrã entrou em modo de suspensão durante a aula.',
      'Possível roubo de cookie/token de sessão ativo ou existência de um método/sessão legado que não exigiu novo desafio MFA.',
      'A substituição do cabo de ligação ao projetor.',
    ],
    correctIndex: 2,
    explanation:
      'Cookies de sessão roubados ou protocolos legados sem MFA permitem reutilizar ou contornar a autenticação sem gerar novas notificações no telemóvel.',
    bestPractice:
      'Revoga todas as sessões ativas, muda a palavra-passe, desativa protocolos antigos e reporta o registo suspeito à equipa técnica.',
  },
  {
    id: 'ava-14',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Fugas de dados',
    prompt:
      'Verdadeiro ou falso: depois de mudar a palavra-passe de uma conta invadida, é fundamental encerrar todas as sessões e revogar dispositivos ou tokens ativos para cortar o acesso a sessões já autenticadas.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. Em muitas plataformas, mudar apenas a palavra-passe não invalida automaticamente sessões ou tokens OAuth já emitidos.',
    bestPractice:
      'Num incidente de conta, combina alteração de palavra-passe com revogação global de sessões, tokens e aplicações ligadas.',
  },
  {
    id: 'ava-15',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Criação de palavras-passe seguras',
    prompt:
      'Ao analisar a resistência contra ataques offline de força bruta, por que razão o comprimento elevado com aleatoriedade real (entropia) supera regras curtas de complexidade obrigatória?',
    options: [
      'Porque palavras curtas não podem conter vogais acentuadas.',
      'Porque os servidores escolares bloqueiam palavras-passe acima de 10 caracteres.',
      'Porque a entropia depende apenas do tipo de teclado utilizado.',
      'Porque cada carácter aleatório adicional multiplica exponencialmente o espaço total de combinações possíveis.',
    ],
    correctIndex: 3,
    explanation:
      'Enquanto regras previsíveis em 8 caracteres restringem muito as variações usadas pelas pessoas, aumentar o comprimento com aleatoriedade real eleva exponencialmente o custo computacional.',
    bestPractice:
      'Prioriza comprimento elevado (14+ caracteres) e geração aleatória real sem fórmulas previsíveis.',
  },
  {
    id: 'ava-16',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Gestores de palavras-passe',
    prompt:
      'Vais configurar pela primeira vez a frase-passe principal do cofre do teu gestor de palavras-passe. Que prática garante simultaneamente segurança elevada e prevenção contra esquecimento definitivo?',
    options: [
      'Usar a tua data de nascimento para nunca falhar.',
      'Escolher uma frase-passe única e longa (5+ palavras aleatórias memorizadas), guardar uma cópia de emergência em local físico seguro e proteger a conta com MFA.',
      'Guardar a frase-passe principal num ficheiro de texto no ambiente de trabalho.',
      'Partilhar a frase-passe principal num grupo de mensagens para referência rápida.',
    ],
    correctIndex: 1,
    explanation:
      'A frase-passe principal não pode ser recuperada se a perderes num cofre cifrado; combiná-la com memorização e cópia física segura evita bloqueio definitivo sem enfraquecer a cifra.',
    bestPractice:
      'Cria uma frase-passe principal forte e exclusiva, protege o acesso ao cofre com MFA e mantém cópia de emergência offline segura.',
  },
  {
    id: 'ava-17',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Autenticação multifator',
    prompt:
      'Verdadeiro ou falso: se um utilizador tiver registado apenas uma chave física de segurança e a perder sem códigos de reserva nem segunda chave, conseguirá sempre recuperar a conta em segundos clicando em «Esqueci-me da chave» sem validação adicional.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 1,
    explanation:
      'Falso. Se fosse trivial contornar o segundo fator com um clique, o MFA perderia eficácia; sem chave de reserva ou códigos de recuperação, a recuperação exige validação rigorosa ou intervenção administrativa.',
    bestPractice:
      'Configura sempre uma segunda chave de reserva ou guarda os códigos de recuperação em local seguro e separado.',
  },
  {
    id: 'ava-18',
    difficulty: 'avancado',
    format: 'escolha_multipla',
    topic: 'Recuperação segura de contas',
    prompt:
      'Qual é a principal fragilidade das perguntas de segurança tradicionais («Onde nasceste?», «Qual foi a tua primeira escola?») face a códigos de reserva cifrados ou reposição validada?',
    options: [
      'Exigem ligação por fibra ótica para funcionar.',
      'Impedem o utilizador de alterar a palavra-passe posteriormente.',
      'Baseiam-se em factos estáticos frequentemente expostos em redes sociais, registos públicos ou engenharia social.',
      'Ocupam demasiado espaço na memória do navegador.',
    ],
    correctIndex: 2,
    explanation:
      'Respostas biográficas não são verdadeiramente secretas nem podem ser facilmente substituídas, tornando-as vulneráveis a pesquisa aberta e engenharia social.',
    bestPractice:
      'Substitui perguntas biográficas por códigos de reserva cifrados, segundo fator ou canais administrativos verificados.',
  },
  {
    id: 'ava-19',
    difficulty: 'avancado',
    format: 'decisao',
    topic: 'Partilha de credenciais',
    prompt:
      'Um técnico externo solicita por e-mail as credenciais da conta de administrador da plataforma escolar para «realizar testes rápidos de compatibilidade». Como proceder segundo o princípio do menor privilégio?',
    options: [
      'Nunca entregar credenciais de administrador; confirmar a autorização pela direção e criar uma conta temporária dedicada apenas com as permissões estritamente necessárias e prazo de expiração.',
      'Enviar a palavra-passe de administrador por e-mail e pedir para apagar a mensagem depois.',
      'Desativar o MFA da conta de administrador durante uma semana.',
      'Criar uma conta sem palavra-passe partilhada por toda a equipa externa.',
    ],
    correctIndex: 0,
    explanation:
      'Partilhar contas administrativas elimina a rastreabilidade e concede acesso total desnecessário; acessos externos devem ser nominais, mínimos e temporários.',
    bestPractice:
      'Aplica o princípio do menor privilégio com contas nominais temporárias e revogação imediata após a intervenção.',
  },
  {
    id: 'ava-20',
    difficulty: 'avancado',
    format: 'verdadeiro_falso',
    topic: 'Proteção da identidade digital',
    prompt:
      'Verdadeiro ou falso: instalar apenas extensões de navegador provenientes de fontes confiáveis e com o mínimo de permissões reduz o risco de leitura indevida de formulários de autenticação ou cookies de sessão.',
    options: ['Verdadeiro', 'Falso'],
    correctIndex: 0,
    explanation:
      'Verdadeiro. Extensões com permissão de leitura em todas as páginas podem aceder a palavras-passe introduzidas e cookies de sessão ativos no navegador.',
    bestPractice:
      'Audita periodicamente as extensões instaladas, remove as desnecessárias e limita permissões aos sites indispensáveis.',
  },
];
