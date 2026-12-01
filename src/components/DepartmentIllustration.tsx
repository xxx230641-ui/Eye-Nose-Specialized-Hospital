interface DepartmentIllustrationProps {
  iconKey: 'eye' | 'ent' | 'dental' | 'optics' | 'audiology';
  className?: string;
}

export function DepartmentIllustration({
  iconKey,
  className = 'w-full h-full',
}: DepartmentIllustrationProps) {
  switch (iconKey) {
    case 'eye':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="320" height="200" fill="#F4F7FB" />
          <g opacity="0.22" stroke="#1769AA" strokeWidth="1">
            <line x1="0" y1="100" x2="320" y2="100" strokeDasharray="4 4" />
            <line x1="160" y1="0" x2="160" y2="200" strokeDasharray="4 4" />
            <circle cx="160" cy="100" r="78" />
          </g>
          <path
            d="M44 100C76 58 118 40 160 40C202 40 244 58 276 100C244 142 202 160 160 160C118 160 76 142 44 100Z"
            stroke="#102B55"
            strokeWidth="2.5"
            fill="#FFFFFF"
          />
          <circle
            cx="160"
            cy="100"
            r="38"
            stroke="#1769AA"
            strokeWidth="2"
            fill="#E9EFF7"
          />
          <circle cx="160" cy="100" r="18" fill="#102B55" />
          <circle cx="167" cy="93" r="5" fill="#FFFFFF" />
          <path
            d="M118 100C118 76.8 136.8 58 160 58"
            stroke="#C92E45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ent':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="320" height="200" fill="#F4F7FB" />
          <g opacity="0.22" stroke="#1769AA" strokeWidth="1">
            <circle cx="160" cy="100" r="74" />
            <circle cx="160" cy="100" r="52" strokeDasharray="3 4" />
          </g>
          {/* Endoscopic precision profile & sinus contour */}
          <path
            d="M124 44C144 44 166 56 172 78C178 100 172 118 190 130C202 138 202 156 184 162"
            stroke="#102B55"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M108 112C122 104 138 104 152 112"
            stroke="#1769AA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M214 58C228 70 236 86 236 102C236 122 222 138 208 144"
            stroke="#C92E45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="160" cy="84" r="10" stroke="#1769AA" strokeWidth="2" fill="#FFFFFF" />
          <circle cx="160" cy="84" r="3.5" fill="#C92E45" />
          <line x1="92" y1="84" x2="146" y2="84" stroke="#102B55" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      );

    case 'dental':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="320" height="200" fill="#F4F7FB" />
          <g opacity="0.22" stroke="#1769AA" strokeWidth="1">
            <line x1="60" y1="100" x2="260" y2="100" strokeDasharray="4 4" />
            <circle cx="160" cy="100" r="76" />
          </g>
          <path
            d="M126 54C112 54 100 66 100 84C100 106 112 126 120 152C124 164 138 164 142 150L148 124C151 114 169 114 172 124L178 150C182 164 196 164 200 152C208 126 220 106 220 84C220 66 208 54 194 54C181 54 170 62 160 62C150 62 139 54 126 54Z"
            fill="#FFFFFF"
            stroke="#102B55"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M120 78C130 70 144 72 160 72C176 72 190 70 200 78"
            stroke="#1769AA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M210 46L214 56L224 60L214 64L210 74L206 64L196 60L206 56L210 46Z"
            fill="#C92E45"
          />
        </svg>
      );

    case 'optics':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="320" height="200" fill="#F4F7FB" />
          <g opacity="0.2" stroke="#1769AA" strokeWidth="1">
            <line x1="40" y1="68" x2="280" y2="68" />
            <line x1="40" y1="132" x2="280" y2="132" />
            <line x1="160" y1="24" x2="160" y2="176" strokeDasharray="4 4" />
          </g>
          {/* Optical frame & precision lens rings */}
          <circle
            cx="112"
            cy="102"
            r="38"
            fill="#FFFFFF"
            stroke="#102B55"
            strokeWidth="2.5"
          />
          <circle
            cx="208"
            cy="102"
            r="38"
            fill="#FFFFFF"
            stroke="#102B55"
            strokeWidth="2.5"
          />
          <path
            d="M150 98C155 92 165 92 170 98"
            stroke="#C92E45"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="56" y1="98" x2="74" y2="98" stroke="#102B55" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="246" y1="98" x2="264" y2="98" stroke="#102B55" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="112" cy="102" r="24" stroke="#1769AA" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="208" cy="102" r="24" stroke="#1769AA" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );

    case 'audiology':
      return (
        <svg
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect width="320" height="200" fill="#F4F7FB" />
          <g opacity="0.22" stroke="#1769AA" strokeWidth="1">
            <circle cx="160" cy="100" r="76" />
          </g>
          {/* Acoustic calibration rings & waveform */}
          <path
            d="M116 74C126 58 148 52 168 58C188 64 198 84 194 106C190 124 176 134 174 148C172 158 162 166 150 164C138 162 132 150 136 138"
            stroke="#102B55"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M142 84C150 76 164 76 172 86C178 96 172 110 160 116C150 120 148 130 152 138"
            stroke="#1769AA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M214 78C224 88 224 112 214 122"
            stroke="#C92E45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M228 64C244 82 244 118 228 136"
            stroke="#1769AA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M78 100H94L102 82L110 118L118 92L124 100H134"
            stroke="#C92E45"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
