export function FortressVisual() {
  return (
    <div
      className="relative w-full h-full min-h-[240px] rounded-2xl border border-sky-200/80 dark:border-sky-800/80 bg-gradient-to-br from-sky-50 via-white to-emerald-50/70 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/60 p-6 flex flex-col items-center justify-center overflow-hidden"
      aria-label="Ilustração simbólica de uma fortaleza digital protegida por escudo, cadeado e chave"
      role="img"
    >
      {/* Subtle architectural grid lines */}
      <svg
        viewBox="0 0 360 240"
        className="w-full max-w-[340px] h-auto"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fortressWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="fortressShield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>

        {/* Protective outer concentric rings */}
        <circle
          cx="180"
          cy="122"
          r="102"
          fill="none"
          stroke="currentColor"
          className="text-sky-300/60 dark:text-sky-700/50"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle
          cx="180"
          cy="122"
          r="82"
          fill="none"
          stroke="currentColor"
          className="text-emerald-400/50 dark:text-emerald-700/40"
          strokeWidth="1.5"
        />

        {/* Ground base */}
        <rect
          x="52"
          y="194"
          width="256"
          height="10"
          rx="5"
          className="fill-slate-300/80 dark:fill-slate-700"
        />

        {/* Left & Right Fortress Towers */}
        <path
          d="M72 194 V104 H84 V92 H96 V104 H108 V92 H120 V194 Z"
          fill="url(#fortressWall)"
          stroke="currentColor"
          className="text-sky-700 dark:text-sky-400"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M240 194 V92 H252 V104 H264 V92 H276 V104 H288 V194 Z"
          fill="url(#fortressWall)"
          stroke="currentColor"
          className="text-sky-700 dark:text-sky-400"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Central Fortress Rampart */}
        <path
          d="M112 194 V84 H128 V70 H144 V84 H160 V70 H200 V84 H216 V70 H232 V84 H248 V194 Z"
          className="fill-white dark:fill-slate-800 stroke-sky-800 dark:stroke-sky-400"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Fortress Gate Arch */}
        <path
          d="M156 194 V156 C156 141 204 141 204 156 V194 Z"
          className="fill-sky-100 dark:fill-slate-900 stroke-sky-700 dark:stroke-sky-500"
          strokeWidth="2"
        />

        {/* Central Shield Emblem */}
        <path
          d="M180 94 L212 106 V130 C212 150 198 164 180 172 C162 164 148 150 148 130 V106 Z"
          fill="url(#fortressShield)"
        />
        {/* Padlock inside Shield */}
        <path
          d="M171 128 V122 C171 116.5 175 113 180 113 C185 113 189 116.5 189 122 V128"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="167"
          y="128"
          width="26"
          height="20"
          rx="4"
          fill="#ffffff"
        />
        <circle cx="180" cy="138" r="2.6" fill="#0369a1" />

        {/* Left key badge */}
        <g transform="translate(86, 134)">
          <circle
            cx="10"
            cy="10"
            r="7"
            fill="none"
            stroke="currentColor"
            className="text-amber-600 dark:text-amber-400"
            strokeWidth="2.2"
          />
          <path
            d="M17 10 H28 M24 10 V15 M28 10 V14"
            fill="none"
            stroke="currentColor"
            className="text-amber-600 dark:text-amber-400"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Right verification check badge */}
        <g transform="translate(254, 130)">
          <circle
            cx="12"
            cy="12"
            r="11"
            className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-700 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          <path
            d="M7.5 12.5 L10.8 15.8 L16.8 9.2"
            fill="none"
            stroke="currentColor"
            className="text-emerald-700 dark:text-emerald-400"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      <p className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-300 text-center">
        Camadas de defesa: palavras-passe únicas · segundo fator · vigilância digital
      </p>
    </div>
  );
}
