import { useId } from 'react'

/* Illustrated product art, used until real photos are uploaded in /admin. */
const THEMES = {
  jaggery: { bg: ['#f8c75a', '#e9951c'], fill: '#8a4316', fill2: '#b8662a', leaf: true },
  sugar: { bg: ['#fbe9d0', '#f2cfa2'], fill: '#fffdf8', fill2: '#efe3cc', leaf: true },
  dryfruit: { bg: ['#6b1d16', '#3d0e0c'], fill: '#9b5a22', fill2: '#c98a3e', nuts: true },
  sugarfree: { bg: ['#dfe7cf', '#b9c99d'], fill: '#5a2a17', fill2: '#7d4426', leaf: true },
  gift: { bg: ['#b41d24', '#5c1712'] },
}

function Roll({ x, y, w = 128, h = 44, r = 0, fill, fill2, nuts, uid }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x="2" y="6" width={w} height={h} rx="11" fill="#000" opacity=".14" />
      <rect width={w} height={h} rx="11" fill={`url(#sheet-${uid})`} />
      {[0.22, 0.38, 0.55, 0.72].map((f, i) => (
        <path key={i} d={`M${w * f} 3 q4 ${h / 2} 0 ${h - 6}`} stroke="#d9c49c" strokeWidth="1.1" fill="none" opacity=".7" />
      ))}
      <rect x="6" y="5" width={w - 26} height="5" rx="2.5" fill="#fff" opacity=".55" />
      <ellipse cx={w - 10} cy={h / 2} rx="10" ry={h / 2 - 2} fill="#f3e6cc" />
      <ellipse cx={w - 10} cy={h / 2} rx="7" ry={h / 2 - 6} fill={fill} />
      <ellipse cx={w - 10} cy={h / 2} rx="4" ry={h / 2 - 11} fill={fill2} />
      <path d={`M${w - 15} ${h / 2 - 8} q5 8 0 16`} stroke="#fff6e4" strokeWidth="1.4" fill="none" />
      {nuts && (
        <>
          <ellipse cx={w * 0.3} cy={-3} rx="7" ry="4" fill="#e9c98f" transform={`rotate(-20 ${w * 0.3} -3)`} />
          <ellipse cx={w * 0.55} cy={-4} rx="6" ry="3.5" fill="#b8793a" />
          <ellipse cx={w * 0.45} cy={-2} rx="4" ry="2.6" fill="#8fae4a" />
        </>
      )}
    </g>
  )
}

export default function SweetArt({ variant = 'jaggery', image, className = '', label }) {
  const uid = useId().replace(/:/g, '')
  if (image) return <img src={image} alt={label || ''} className={`h-full w-full object-cover ${className}`} loading="lazy" />
  const th = THEMES[variant] || THEMES.jaggery
  return (
    <svg viewBox="0 0 300 300" className={`h-full w-full ${className}`} role="img" aria-label={label || variant}>
      <defs>
        <radialGradient id={`bg-${uid}`} cx="35%" cy="25%" r="90%">
          <stop offset="0" stopColor={th.bg[0]} />
          <stop offset="1" stopColor={th.bg[1]} />
        </radialGradient>
        <linearGradient id={`sheet-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbf2" />
          <stop offset=".6" stopColor="#f4e7cd" />
          <stop offset="1" stopColor="#e6d1a8" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7dc93" />
          <stop offset=".5" stopColor="#c9a14a" />
          <stop offset="1" stopColor="#f3d27c" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#bg-${uid})`} />
      <g opacity=".13" fill="#fff">
        {Array.from({ length: 36 }).map((_, i) => (
          <circle key={i} cx={(i % 6) * 54 + 20} cy={Math.floor(i / 6) * 54 + 20} r="2" />
        ))}
      </g>

      {variant === 'gift' ? (
        <g>
          <ellipse cx="150" cy="248" rx="108" ry="14" fill="#000" opacity=".22" />
          <rect x="52" y="120" width="196" height="122" rx="10" fill="#4a1310" />
          <rect x="52" y="120" width="196" height="122" rx="10" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <rect x="62" y="130" width="176" height="102" rx="6" fill="none" stroke="#c9a14a" strokeWidth="1" strokeDasharray="3 4" opacity=".8" />
          <rect x="40" y="96" width="220" height="34" rx="8" fill="#5c1712" stroke={`url(#gold-${uid})`} strokeWidth="3" />
          <rect x="136" y="96" width="28" height="146" fill="#f6ac1c" />
          <rect x="40" y="106" width="220" height="14" fill="#f6ac1c" opacity=".0" />
          <path d="M150 96 C120 60 92 70 104 90 C112 102 140 98 150 96 Z" fill="#f6ac1c" stroke="#d98e0b" strokeWidth="2" />
          <path d="M150 96 C180 60 208 70 196 90 C188 102 160 98 150 96 Z" fill="#f6ac1c" stroke="#d98e0b" strokeWidth="2" />
          <circle cx="150" cy="96" r="10" fill="#d98e0b" />
          <text x="100" y="196" textAnchor="middle" fontFamily="Noto Serif Telugu, serif" fontSize="17" fontWeight="700" fill="#f6ac1c">నాయుడు</text>
          <text x="204" y="196" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="15" fontStyle="italic" fill="#e6cf96">Naidu</text>
        </g>
      ) : (
        <g>
          {th.leaf ? (
            <g>
              <path d="M18 214 C70 150 230 150 284 208 C232 262 70 270 18 214 Z" fill="#2f6b3a" />
              <path d="M18 214 C110 206 200 206 284 208" stroke="#a9cf86" strokeWidth="2" fill="none" />
              {[70, 110, 150, 190, 230].map((x) => (
                <path key={x} d={`M${x} 209 q12 -22 30 -34 M${x} 209 q12 22 30 32`} stroke="#5d9150" strokeWidth="1.4" fill="none" />
              ))}
            </g>
          ) : (
            <g>
              <ellipse cx="150" cy="214" rx="128" ry="44" fill="#000" opacity=".25" />
              <ellipse cx="150" cy="208" rx="126" ry="42" fill={`url(#gold-${uid})`} />
              <ellipse cx="150" cy="206" rx="104" ry="32" fill="#b98d3b" opacity=".55" />
            </g>
          )}
          <Roll uid={uid} x={40} y={176} fill={th.fill} fill2={th.fill2} nuts={th.nuts} />
          <Roll uid={uid} x={136} y={172} fill={th.fill} fill2={th.fill2} nuts={th.nuts} r={-2} />
          <Roll uid={uid} x={88} y={130} fill={th.fill} fill2={th.fill2} nuts={th.nuts} r={-3} />
          {variant === 'sugarfree' && (
            <g transform="translate(232 40)">
              <circle r="26" fill="#2f6b3a" />
              <text y="-2" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="800" fill="#fff">NO</text>
              <text y="11" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="8.5" fontWeight="700" fill="#dfe7cf">SUGAR</text>
            </g>
          )}
          {variant === 'jaggery' && (
            <g transform="translate(236 64)">
              <rect x="-20" y="-16" width="40" height="32" rx="8" fill="#8a4316" />
              <rect x="-16" y="-12" width="32" height="10" rx="4" fill="#b8662a" opacity=".7" />
            </g>
          )}
          {variant === 'dryfruit' && (
            <g>
              <ellipse cx="62" cy="88" rx="11" ry="6" fill="#e9c98f" transform="rotate(-25 62 88)" />
              <ellipse cx="236" cy="70" rx="10" ry="6" fill="#b8793a" />
              <ellipse cx="250" cy="96" rx="7" ry="4" fill="#8fae4a" />
            </g>
          )}
        </g>
      )}
    </svg>
  )
}
