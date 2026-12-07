'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Action, Emotion } from '@/lib/types';

type Props = { emotion: Emotion; action: Action; speaking?: boolean };

const actionVariants: Record<Action, any> = {
  none: { y: [0, -4, 0], rotate: [0, 0, 0] },
  bounce: { y: [0, -22, 0, -8, 0], transition: { duration: 0.8 } },
  jump: { y: [0, -62, 0], rotate: [0, -7, 7, 0], transition: { duration: 0.9 } },
  dance: { rotate: [0, -10, 10, -8, 8, 0], y: [0, -8, 0, -8, 0], transition: { duration: 1.5 } },
  run: { x: [-5, 5, -5, 5, 0], rotate: [-4, 4, -4, 4, 0], transition: { duration: 0.65 } },
  float: { y: [0, -13, 0], transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } },
  shake: { x: [0, -8, 8, -7, 7, 0], transition: { duration: 0.55 } },
  tilt: { rotate: [0, 9, 9, 0], transition: { duration: 0.7 } },
  wave: { y: [0, -6, 0], transition: { duration: 0.7 } },
  point: { x: [0, 4, 0], transition: { duration: 0.6 } },
};

export default function Character({ emotion, action, speaking = false }: Props) {
  const eyeScale = emotion === 'surprised' ? 1.24 : emotion === 'sleepy' || emotion === 'sad' ? 0.76 : 1;
  const mouth = emotion === 'sad' ? 'M-20 9 Q0 -8 20 9' : emotion === 'surprised' ? 'M-7 1 Q0 -8 7 1 Q8 13 0 14 Q-8 13 -7 1' : emotion === 'angry' ? 'M-18 8 Q0 -2 18 8' : emotion === 'confused' ? 'M-15 7 Q0 1 15 7' : 'M-20 0 Q0 20 20 0 Q0 8 -20 0';
  const armWave = action === 'wave' || action === 'point' || action === 'dance';
  return <motion.div className={`mascot-wrap emotion-${emotion}`} animate={actionVariants[action] || actionVariants.none}>
    <svg className="mascot" viewBox="0 0 420 470" role="img" aria-label={`Orange cartoon clock character feeling ${emotion}`}>
      <defs>
        <radialGradient id="clockFill" cx="34%" cy="25%" r="80%"><stop offset="0%" stopColor="#ff9b39"/><stop offset="100%" stopColor="#f36b19"/></radialGradient>
        <linearGradient id="shoeFill" x2="0" y2="1"><stop stopColor="#ff9a3d"/><stop offset="1" stopColor="#a84b1e"/></linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="9" stdDeviation="5" floodColor="#5b2b12" floodOpacity=".22"/></filter>
      </defs>
      {/* Legs */}
      <g className="legs" stroke="#171717" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M178 354 Q173 390 169 414"/><path d="M241 354 Q249 390 253 414"/>
      </g>
      <g className="shoes" stroke="#171717" strokeWidth="5" strokeLinejoin="round">
        <path d="M137 414 Q146 405 170 410 L181 423 Q188 437 170 443 L139 441 Q125 435 137 414Z" fill="url(#shoeFill)"/>
        <path d="M228 414 Q245 406 263 414 L278 432 Q280 443 263 445 L233 440 Q220 432 228 414Z" fill="url(#shoeFill)"/>
        <path d="M134 435 Q157 442 180 433 M226 435 Q252 444 276 435" fill="none" stroke="#713718" strokeWidth="3"/>
      </g>
      {/* Arms behind body */}
      <g className="arms" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <motion.g animate={armWave ? { rotate: [0, -22, 5, -18, 0] } : emotion === 'angry' ? { rotate: [0, 5, -5, 0] } : { rotate: 0 }} style={{ transformOrigin: '90px 250px' }} transition={{ duration: action === 'wave' ? 1 : .7, repeat: action === 'wave' ? 2 : 0 }}>
          <path d="M105 251 Q53 248 50 291 L39 327" stroke="#171717" strokeWidth="25"/><path d="M105 251 Q53 248 50 291 L39 327" stroke="#f47722" strokeWidth="17"/>
          <path d="M22 324 Q8 315 9 335 L13 352 Q25 366 39 354 L48 339 Q49 325 36 327 L31 340 L29 328Z" fill="#fffdf0" stroke="#171717" strokeWidth="5"/>
        </motion.g>
        <motion.g animate={action === 'point' ? { rotate: [-5, -30, -5] } : action === 'wave' ? { rotate: [0, 30, -8, 30, 0] } : { rotate: 0 }} style={{ transformOrigin: '316px 246px' }} transition={{ duration: .8 }}>
          <path d="M312 247 Q366 245 369 206 L381 177" stroke="#171717" strokeWidth="25"/><path d="M312 247 Q366 245 369 206 L381 177" stroke="#f47722" strokeWidth="17"/>
          <path d="M368 174 Q369 155 384 154 Q395 156 390 169 L384 182 Q377 193 367 184Z" fill="#fffdf0" stroke="#171717" strokeWidth="5"/>
          <path d="M384 157 L390 141" stroke="#171717" strokeWidth="6" strokeLinecap="round"/>
        </motion.g>
      </g>
      {/* Clock body */}
      <g filter="url(#shadow)">
        <circle cx="210" cy="205" r="151" fill="#8c431e" stroke="#171717" strokeWidth="8" transform="translate(0 7)"/>
        <circle cx="210" cy="199" r="151" fill="url(#clockFill)" stroke="#171717" strokeWidth="9"/>
        <circle cx="210" cy="199" r="140" fill="none" stroke="#d85c1a" strokeWidth="3"/>
      </g>
      {/* Clock ticks */}
      <g stroke="#171717" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="210" y1="65" x2="210" y2={i % 3 === 0 ? 88 : 78} strokeWidth={i % 3 === 0 ? 8 : 5} transform={`rotate(${i * 30} 210 199)`} />)}
      </g>
      {/* Brows */}
      <g className="brows" stroke="#171717" strokeWidth="6" strokeLinecap="round" fill="none">
        {emotion === 'angry' ? <><path d="M137 132 L178 145"/><path d="M241 145 L281 132"/></> : emotion === 'sad' ? <><path d="M137 141 L177 127"/><path d="M243 127 L282 141"/></> : <><path d="M139 126 Q158 113 179 127"/><path d="M242 127 Q263 113 281 126"/></>}
      </g>
      {/* Eyes */}
      <g className="eyes" style={{ transform: `translateY(${emotion === 'sleepy' ? 8 : 0}px)` }}>
        <g transform={`translate(0 0) scale(1 ${eyeScale})`}>
          <ellipse cx="160" cy="177" rx="31" ry="43" fill="#fffdf3" stroke="#171717" strokeWidth="5"/>
          <ellipse cx="260" cy="177" rx="31" ry="43" fill="#fffdf3" stroke="#171717" strokeWidth="5"/>
          <ellipse cx={emotion === 'confused' ? 170 : 166} cy="184" rx="14" ry="27" fill="#171717"/><ellipse cx={emotion === 'confused' ? 251 : 256} cy="184" rx="14" ry="27" fill="#171717"/>
          <ellipse cx="170" cy="174" rx="5" ry="9" fill="white"/><ellipse cx="260" cy="174" rx="5" ry="9" fill="white"/>
          <path d="M133 139 l-9 -10 M145 132 l-4 -12 M158 130 l0 -12 M173 132 l5 -12 M186 140 l9 -9 M233 140 l-9 -9 M246 132 l-4 -12 M260 130 l0 -12 M274 132 l5 -12 M286 140 l9 -9" stroke="#171717" strokeWidth="4" strokeLinecap="round"/>
        </g>
      </g>
      {/* Nose and mouth */}
      <circle cx="210" cy="231" r="6" fill="#171717"/>
      <g className="mouth">
        <path d={mouth} transform="translate(210 270)" fill={emotion === 'surprised' ? '#7b3323' : '#fffdf3'} stroke="#171717" strokeWidth="5" strokeLinejoin="round"/>
        {(speaking || emotion === 'talking') && <path d="M197 276 Q210 284 223 276" stroke="#b9472b" strokeWidth="3" fill="none"/>}
      </g>
      {/* Cheek marks */}
      <path d="M95 222 l20 4 M305 226 l20 -4" stroke="#a94c20" strokeWidth="5" strokeLinecap="round" opacity=".75"/>
      {/* Small wrist cuffs */}
      <path d="M37 312 l17 7 M365 193 l17 7" stroke="#fffdf3" strokeWidth="7" strokeLinecap="round"/>
    </svg>
    <AnimatePresence mode="wait"><motion.div key={emotion} className="emotion-chip" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>{emotion === 'idle' ? 'ON DUTY' : emotion.toUpperCase()}</motion.div></AnimatePresence>
  </motion.div>;
}
