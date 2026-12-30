import React from 'react'

/**
 * Handcrafted metallic-gold vector SVG ornaments:
 * Lord Ganesha emblem, royal lotus dividers, mandala watermarks, corner filigrees,
 * and regal Bride/Groom crests used when no custom portrait photograph is uploaded.
 */

export function GaneshaEmblem({ className = '', size = 160 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sacred Lord Ganesha emblem"
    >
      <defs>
        <linearGradient id="ganeshGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4AE" />
          <stop offset="48%" stopColor="#C9A24B" />
          <stop offset="100%" stopColor="#E6CE8A" />
        </linearGradient>
        <radialGradient id="ganeshGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6CE8A" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#C9A24B" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft aura & outer scalloped mandala ring */}
      <circle cx="110" cy="110" r="102" fill="url(#ganeshGlow)" />
      <circle cx="110" cy="110" r="92" stroke="url(#ganeshGold)" strokeWidth="1.2" strokeOpacity="0.7" />
      <circle cx="110" cy="110" r="84" stroke="url(#ganeshGold)" strokeWidth="0.8" strokeDasharray="3 4" strokeOpacity="0.8" />

      {/* 12 lotus medallion dots */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x = 110 + Math.cos(angle) * 96
        const y = 110 + Math.sin(angle) * 96
        return <circle key={i} cx={x} cy={y} r="2.2" fill="url(#ganeshGold)" />
      })}

      {/* Stylized Royal Mukut (Crown) */}
      <path
        d="M89 66 C94 50, 102 42, 110 34 C118 42, 126 50, 131 66 Z"
        stroke="url(#ganeshGold)"
        strokeWidth="2.4"
        fill="rgba(230,206,138,0.12)"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="30" r="3.6" fill="url(#ganeshGold)" />
      <path d="M84 68 Q110 58 136 68" stroke="url(#ganeshGold)" strokeWidth="2.6" strokeLinecap="round" />

      {/* Majestic Ears */}
      <path
        d="M85 78 C60 66, 46 84, 52 108 C57 125, 74 128, 86 116"
        stroke="url(#ganeshGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(230,206,138,0.08)"
      />
      <path
        d="M135 78 C160 66, 174 84, 168 108 C163 125, 146 128, 134 116"
        stroke="url(#ganeshGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="rgba(230,206,138,0.08)"
      />

      {/* Forehead & Graceful Tilak */}
      <path
        d="M87 74 C92 68, 128 68, 133 74"
        stroke="url(#ganeshGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M104 79 Q110 85 116 79" stroke="url(#ganeshGold)" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M105.5 84 Q110 89 114.5 84" stroke="url(#ganeshGold)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="110" cy="91" r="2.1" fill="url(#ganeshGold)" />

      {/* Serene Eyes */}
      <path d="M90 95 Q97 91 103 96" stroke="url(#ganeshGold)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M117 96 Q123 91 130 95" stroke="url(#ganeshGold)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Iconic Flowing Trunk (Left-Curving Vakratunda) */}
      <path
        d="M102 98 C100 112, 95 126, 97 139 C99 152, 114 156, 121 146 C125 140, 122 132, 115 133 C109 134, 108 140, 112 142"
        stroke="url(#ganeshGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M118 98 C122 110, 126 118, 125 128"
        stroke="url(#ganeshGold)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Tusks */}
      <path d="M98 113 L89 120" stroke="url(#ganeshGold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M122 113 L129 117" stroke="url(#ganeshGold)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Shoulders & Sacred Garland Arch */}
      <path
        d="M72 138 C80 156, 94 166, 110 166 C126 166, 140 156, 148 138"
        stroke="url(#ganeshGold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="1 0"
      />

      {/* Blooming Lotus Pedestal Base */}
      <path
        d="M110 176 C100 166, 86 168, 82 176 C92 183, 102 183, 110 176 Z"
        stroke="url(#ganeshGold)"
        strokeWidth="1.6"
        fill="rgba(230,206,138,0.16)"
      />
      <path
        d="M110 176 C120 166, 134 168, 138 176 C128 183, 118 183, 110 176 Z"
        stroke="url(#ganeshGold)"
        strokeWidth="1.6"
        fill="rgba(230,206,138,0.16)"
      />
      <path
        d="M110 168 C104 176, 104 184, 110 189 C116 184, 116 176, 110 168 Z"
        fill="url(#ganeshGold)"
        fillOpacity="0.88"
      />
      <path d="M74 182 Q110 192 146 182" stroke="url(#ganeshGold)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function LotusDivider({ className = '', dark = false }) {
  const stroke = dark ? '#E6CE8A' : '#C9A24B'
  return (
    <svg
      className={className}
      width="220"
      height="32"
      viewBox="0 0 220 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ margin: '1rem auto', display: 'block' }}
      aria-hidden="true"
    >
      <path d="M8 16 H84" stroke={stroke} strokeWidth="1" strokeOpacity="0.7" />
      <path d="M136 16 H212" stroke={stroke} strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="88" cy="16" r="2" fill={stroke} />
      <circle cx="132" cy="16" r="2" fill={stroke} />
      {/* Center Lotus */}
      <path
        d="M110 6 C105 12, 105 20, 110 25 C115 20, 115 12, 110 6 Z"
        fill={stroke}
        fillOpacity="0.85"
      />
      <path
        d="M110 25 C102 22, 96 17, 94 11 C100 12, 106 16, 110 25 Z"
        stroke={stroke}
        strokeWidth="1.2"
        fill={stroke}
        fillOpacity="0.28"
      />
      <path
        d="M110 25 C118 22, 124 17, 126 11 C120 12, 114 16, 110 25 Z"
        stroke={stroke}
        strokeWidth="1.2"
        fill={stroke}
        fillOpacity="0.28"
      />
      <path d="M100 26 Q110 29 120 26" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

export function CornerFiligree({ className = '', color = '#C9A24B' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M6 112 V20 C6 12, 12 6, 20 6 H112" stroke={color} strokeWidth="1.8" strokeOpacity="0.65" />
      <path d="M14 96 V24 C14 18, 18 14, 24 14 H96" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
      <path
        d="M22 22 C36 22, 42 28, 42 42 C28 42, 22 36, 22 22 Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.2"
      />
      <path d="M46 22 Q64 20 74 14" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M22 46 Q20 64 14 74" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="52" cy="30" r="2.2" fill={color} />
      <circle cx="30" cy="52" r="2.2" fill={color} />
      <circle cx="14" cy="14" r="3" fill={color} />
    </svg>
  )
}

export function MandalaWatermark({ className = '', color = '#C9A24B' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="185" stroke={color} strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="158" stroke={color} strokeWidth="1.2" />
      <circle cx="200" cy="200" r="120" stroke={color} strokeWidth="1" />
      <circle cx="200" cy="200" r="72" stroke={color} strokeWidth="1.2" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = i * 22.5
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 22 C214 54, 214 82, 200 108 C186 82, 186 54, 200 22 Z"
              stroke={color}
              strokeWidth="1.1"
              fill={color}
              fillOpacity="0.06"
            />
            <path
              d="M200 94 C208 112, 208 128, 200 144 C192 128, 192 112, 200 94 Z"
              stroke={color}
              strokeWidth="1"
            />
          </g>
        )
      })}
    </svg>
  )
}

export function RoyalCoupleMonogram({ type = 'groom', initials = 'M' }) {
  const isBride = type === 'bride'
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <rect width="180" height="180" fill={isBride ? '#FDF1F3' : '#FAF3E6'} />
      <circle cx="90" cy="90" r="72" stroke="#C9A24B" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx="90" cy="90" r="62" stroke="#4A0E1B" strokeWidth="1" strokeOpacity="0.3" />
      {/* Subtle lotus / crown top */}
      {isBride ? (
        <path
          d="M90 36 C84 44, 84 52, 90 56 C96 52, 96 44, 90 36 Z M76 48 Q84 50 90 56 Q96 50 104 48"
          stroke="#C9A24B"
          strokeWidth="1.8"
          fill="rgba(201,162,75,0.28)"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M78 52 L84 40 L90 48 L96 40 L102 52 Z"
          stroke="#C9A24B"
          strokeWidth="1.8"
          fill="rgba(201,162,75,0.28)"
          strokeLinejoin="round"
        />
      )}
      <text
        x="90"
        y="108"
        textAnchor="middle"
        fontFamily="Cinzel Decorative, Cinzel, Georgia, serif"
        fontSize="54"
        fill="#4A0E1B"
        fontWeight="700"
      >
        {initials.charAt(0).toUpperCase()}
      </text>
      <path d="M62 128 Q90 138 118 128" stroke="#C9A24B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
