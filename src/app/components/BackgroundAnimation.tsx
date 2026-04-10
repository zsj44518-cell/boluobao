import { motion } from 'motion/react';

interface BackgroundAnimationProps {
  scene: 'space' | 'indoor' | 'meeting' | 'cooking' | 'ocean' | 'arctic';
}

export function BackgroundAnimation({ scene }: BackgroundAnimationProps) {

  // ========= OCEAN BUBBLES - 小而通透 =========
  const OceanBubbles = () => (
    <>
      {Array.from({ length: 22 }).map((_, i) => {
        const size = 3 + (i % 5) * 2.5;
        return (
          <motion.div
            key={i}
            className="absolute bottom-0 rounded-full"
            style={{
              left: `${(i * 4.7 + 3) % 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle at 28% 22%, rgba(255,255,255,0.95), rgba(200,240,255,0.35) 55%, rgba(130,210,255,0.1))`,
              border: `0.8px solid rgba(255,255,255,0.65)`,
            }}
            animate={{
              y: [0, -900],
              x: [0, (i % 2 === 0 ? 1 : -1) * (6 + (i % 5) * 5)],
              opacity: [0, 0.88, 0.72, 0],
            }}
            transition={{
              duration: 7 + (i % 4) * 1.5,
              repeat: Infinity,
              delay: (i * 0.55) % 7,
              ease: 'linear',
            }}
          />
        );
      })}
    </>
  );

  // ========= OCEAN FISH - 小鱼动画 =========
  const OceanFish = () => {
    type FishItem = {
      top: number; delay: number; scale: number;
      bodyColor: string; tailColor: string; stripeColor: string; dir: number;
    };
    const fishData: FishItem[] = [
      { top: 20, delay: 0,   scale: 1.1,  bodyColor: '#FF8A65', tailColor: '#FF7043', stripeColor: 'rgba(255,255,255,0.4)', dir: 1  },
      { top: 35, delay: 4,   scale: 0.72, bodyColor: '#4FC3F7', tailColor: '#29B6F6', stripeColor: 'rgba(255,255,255,0.35)', dir: -1 },
      { top: 52, delay: 8,   scale: 0.9,  bodyColor: '#FFD54F', tailColor: '#FFCA28', stripeColor: 'rgba(180,90,0,0.3)',     dir: 1  },
      { top: 65, delay: 1.8, scale: 0.65, bodyColor: '#81C784', tailColor: '#66BB6A', stripeColor: 'rgba(255,255,255,0.35)', dir: -1 },
      { top: 28, delay: 11,  scale: 0.8,  bodyColor: '#CE93D8', tailColor: '#AB47BC', stripeColor: 'rgba(255,255,255,0.3)',  dir: 1  },
      { top: 45, delay: 6,   scale: 0.95, bodyColor: '#EF9A9A', tailColor: '#EF5350', stripeColor: 'rgba(255,255,255,0.35)', dir: -1 },
      { top: 75, delay: 3,   scale: 0.6,  bodyColor: '#80DEEA', tailColor: '#4DD0E1', stripeColor: 'rgba(255,255,255,0.3)',  dir: 1  },
    ];

    return (
      <>
        {fishData.map((fish, i) => {
          const w = Math.round(56 * fish.scale);
          const h = Math.round(30 * fish.scale);
          const goRight = fish.dir === 1;
          return (
            <motion.div
              key={`fish-${i}`}
              className="absolute"
              style={{ top: `${fish.top}%`, width: `${w}px`, height: `${h}px`, left: 0 }}
              animate={{
                x: goRight ? [-70, 460] : [460, -70],
                y: [0, -10, 6, -5, 0],
              }}
              transition={{
                x: { duration: 13 + i * 2.8, repeat: Infinity, delay: fish.delay, ease: 'linear' },
                y: { duration: 2.2 + (i % 3) * 0.6, repeat: Infinity, delay: fish.delay * 0.4, ease: 'easeInOut' },
              }}
            >
              <svg
                viewBox="0 0 56 30"
                width={w}
                height={h}
                style={{ transform: goRight ? 'none' : 'scaleX(-1)' }}
              >
                <polygon points="12,15 0,5 0,25" fill={fish.tailColor} opacity={0.92}/>
                <ellipse cx={32} cy={15} rx={22} ry={12} fill={fish.bodyColor}/>
                <ellipse cx={32} cy={15} rx={5} ry={10} fill={fish.stripeColor}/>
                <polygon points="30,3 40,3 35,9" fill={fish.tailColor} opacity={0.75}/>
                <ellipse cx={36} cy={20} rx={7} ry={3.5} fill={fish.tailColor} opacity={0.5} transform="rotate(-20 36 20)"/>
                <circle cx={48} cy={12} r={3.5} fill="white"/>
                <circle cx={48.5} cy={12} r={2} fill="#1a1a2e"/>
                <circle cx={47.5} cy={11} r={0.8} fill="white" opacity={0.9}/>
                <path d="M 52,15 Q 54,16 52,17" fill="none" stroke={fish.tailColor} strokeWidth={0.8} strokeLinecap="round"/>
              </svg>
            </motion.div>
          );
        })}
      </>
    );
  };

  // ========= ARCTIC - 仅雪花 (移除企鹅/海豹) =========
  const ArcticOverlay = () => (
    <>
      {/* 雪花 */}
      {Array.from({ length: 32 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-0 rounded-full bg-white"
          style={{
            left: `${(i * 3.2 + 2) % 100}%`,
            width: `${1.5 + (i % 3) * 0.8}px`,
            height: `${1.5 + (i % 3) * 0.8}px`,
          }}
          animate={{
            y: [0, 900],
            x: [0, (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6)],
            opacity: [0, 0.9, 0.6, 0],
          }}
          transition={{
            duration: 9 + (i % 5) * 1.5,
            repeat: Infinity,
            delay: (i * 0.4) % 7,
            ease: 'linear',
          }}
        />
      ))}
      {/* 大雪花 (六芒形) */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={`big-${i}`}
          className="absolute top-0"
          style={{
            left: `${(i * 11 + 5) % 98}%`,
            width: '8px',
            height: '8px',
          }}
          animate={{
            y: [0, 920],
            x: [0, (i % 2 === 0 ? 1 : -1) * 22],
            rotate: [0, 360],
            opacity: [0, 0.7, 0.45, 0],
          }}
          transition={{
            duration: 14 + (i % 4) * 2,
            repeat: Infinity,
            delay: (i * 0.8) % 6,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 10 10" width="10" height="10">
            <line x1="5" y1="0" x2="5" y2="10" stroke="white" strokeWidth="1" opacity="0.75"/>
            <line x1="0" y1="5" x2="10" y2="5" stroke="white" strokeWidth="1" opacity="0.75"/>
            <line x1="1.5" y1="1.5" x2="8.5" y2="8.5" stroke="white" strokeWidth="1" opacity="0.75"/>
            <line x1="8.5" y1="1.5" x2="1.5" y2="8.5" stroke="white" strokeWidth="1" opacity="0.75"/>
          </svg>
        </motion.div>
      ))}
    </>
  );

  // ========= SPACE STARS =========
  const SpaceStars = () => (
    <>
      {Array.from({ length: 45 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            top: `${(i * 3.7 + 1) % 100}%`,
            left: `${(i * 5.3 + 2) % 100}%`,
            width: `${1 + (i % 3)}px`,
            height: `${1 + (i % 3)}px`,
          }}
          animate={{
            opacity: [0.15, 1, 0.15],
            scale: [0.8, 1.6, 0.8],
          }}
          transition={{
            duration: 2 + (i % 4),
            repeat: Infinity,
            delay: (i * 0.18) % 4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );

  // ========= SPACE PLANETS - 真实星球图片 =========
  const SpacePlanets = () => (
    <>
      {/* 木星 - 较大，右上角 */}
      <motion.div
        className="absolute"
        style={{ top: '6%', right: '8%' }}
        animate={{ scale: [1, 1.03, 1], opacity: [0.88, 1, 0.88] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div style={{
          width: 90, height: 90, borderRadius: '50%', overflow: 'hidden',
          boxShadow: '0 0 36px 10px rgba(180,120,60,0.3), inset -14px -10px 28px rgba(0,0,0,0.6)',
        }}>
          <img
            src="https://images.unsplash.com/photo-1710675122269-f3057a3e8421?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdXBpdGVyJTIwcGxhbmV0JTIwcmVhbCUyMHBob3RvZ3JhcGglMjBuYXNhJTIwc3BhY2V8ZW58MXx8fHwxNzc1NjQ0MjQ0fDA&ixlib=rb-4.1.0&q=80&w=300"
            alt="Jupiter"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </motion.div>

      {/* 土星 - 较小，左上角，带环 */}
      <motion.div
        className="absolute"
        style={{ top: '20%', left: '5%' }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.82, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <div style={{ position: 'relative', width: 62, height: 46 }}>
          {/* 环后半 */}
          <div style={{
            position: 'absolute', top: 16, left: -10, width: 80, height: 16,
            borderRadius: '50%',
            border: '3.5px solid rgba(210,180,100,0.32)',
            zIndex: 0,
          }} />
          {/* 星球本体 */}
          <div style={{
            position: 'absolute', top: 4, left: 12, width: 38, height: 38,
            borderRadius: '50%', overflow: 'hidden', zIndex: 1,
            boxShadow: '0 0 16px 5px rgba(200,160,80,0.25), inset -6px -5px 14px rgba(0,0,0,0.55)',
          }}>
            <img
              src="https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXR1cm4lMjBwbGFuZXQlMjByZWFsJTIwcGhvdG9ncmFwaCUyMHNwYWNlJTIwbmFzYSUyMHJpbmdzfGVufDF8fHx8MTc3NTY0NDI0NXww&ixlib=rb-4.1.0&q=80&w=200"
              alt="Saturn"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          {/* 环前半覆盖 */}
          <div style={{
            position: 'absolute', top: 16, left: -10, width: 80, height: 16,
            borderRadius: '50%',
            border: '3.5px solid rgba(210,180,100,0.18)',
            zIndex: 2,
            clipPath: 'inset(0 0 50% 0)',
          }} />
        </div>
      </motion.div>

      {/* 火星 - 最小，右下 */}
      <motion.div
        className="absolute"
        style={{ top: '58%', right: '14%' }}
        animate={{ opacity: [0.45, 0.72, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      >
        <div style={{
          width: 32, height: 32, borderRadius: '50%', overflow: 'hidden',
          boxShadow: '0 0 12px 4px rgba(200,80,40,0.28), inset -5px -4px 10px rgba(0,0,0,0.55)',
        }}>
          <img
            src="https://images.unsplash.com/photo-1758269636418-9794f2f4f598?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwcmVkJTIwcmVhbCUyMHBob3RvZ3JhcGglMjBzcGFjZXxlbnwxfHx8fDE3NzU2NDQyNDV8MA&ixlib=rb-4.1.0&q=80&w=200"
            alt="Mars"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </motion.div>
    </>
  );

  // ========= INDOOR DUST PARTICLES =========
  const IndoorDust = () => (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${18 + (i * 5.1) % 64}%`,
            top: `${(i * 7.3) % 48}%`,
            width: '3px',
            height: '3px',
            background: 'rgba(255, 215, 130, 0.55)',
          }}
          animate={{
            y: [0, 70, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * 14, 0],
            opacity: [0, 0.65, 0],
          }}
          transition={{
            duration: 9 + (i % 4) * 2,
            repeat: Infinity,
            delay: (i * 0.65) % 5,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );

  // ========= 会议室 SVG 全景背景 =========
  const MeetingRoomBackground = () => {
    const chairYs = [418, 484, 550, 616, 682];

    const getTableLeft = (y: number) => {
      const t = (y - 392) / (758 - 392);
      return 132 + t * (52 - 132);
    };
    const getTableRight = (y: number) => {
      const t = (y - 392) / (758 - 392);
      return 261 + t * (341 - 261);
    };

    return (
      <svg
        viewBox="0 0 393 852"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mrWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0E8F5"/>
            <stop offset="100%" stopColor="#CDD8EE"/>
          </linearGradient>
          <linearGradient id="mrFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C0CADE"/>
            <stop offset="100%" stopColor="#ACB8CC"/>
          </linearGradient>
          <linearGradient id="mrTable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#394870"/>
            <stop offset="100%" stopColor="#222E4A"/>
          </linearGradient>
          <linearGradient id="mrScreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#18396A"/>
            <stop offset="100%" stopColor="#060F22"/>
          </linearGradient>
          <radialGradient id="mrGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(60,140,255,0.25)"/>
            <stop offset="100%" stopColor="rgba(10,40,120,0)"/>
          </radialGradient>
          <filter id="mrGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="chairCushion" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3E547A"/>
            <stop offset="100%" stopColor="#2C3C5A"/>
          </linearGradient>
        </defs>

        <rect width="393" height="852" fill="url(#mrWall)"/>
        <rect x="0" y="0" width="393" height="356" fill="#D5DDED"/>
        <polygon points="0,0 98,356 0,356" fill="#C0CAE0"/>
        <polygon points="393,0 295,356 393,356" fill="#C0CAE0"/>
        <polygon points="0,356 393,356 393,852 0,852" fill="url(#mrFloor)"/>

        {[418, 492, 572, 658, 754].map(y => (
          <line key={`fh${y}`} x1="0" y1={y} x2="393" y2={y} stroke="#A5B0C4" strokeWidth="0.5" opacity="0.75"/>
        ))}
        {[-3,-2,-1,0,1,2,3].map(i => (
          <line key={`fv${i}`}
            x1={196 + i * 56} y1={356}
            x2={196 + i * 265} y2={852}
            stroke="#A5B0C4" strokeWidth="0.5" opacity="0.75"
          />
        ))}

        {[88, 196, 305].map((cx, idx) => (
          <g key={`cl${idx}`}>
            <rect x={cx - 20} y={0} width={40} height={5} rx="2" fill="#B8C4D8"/>
            <ellipse cx={cx} cy={7} rx={20} ry={6} fill="rgba(255,248,210,0.55)"/>
          </g>
        ))}

        <rect x="75" y="32" width="243" height="268" rx="12" fill="#141E34"/>
        <rect x="80" y="37" width="233" height="258" rx="10" fill="url(#mrScreen)"/>
        <rect x="90" y="47" width="213" height="238" rx="6" fill="#040C1A"/>
        <rect x="90" y="47" width="213" height="238" rx="6" fill="url(#mrGlow)"/>
        <line x1="106" y1="68" x2="287" y2="68" stroke="rgba(80,160,255,0.35)" strokeWidth="1"/>
        <line x1="106" y1="264" x2="287" y2="264" stroke="rgba(80,160,255,0.35)" strokeWidth="1"/>
        <line x1="106" y1="68" x2="106" y2="264" stroke="rgba(80,160,255,0.2)" strokeWidth="0.8"/>
        <line x1="287" y1="68" x2="287" y2="264" stroke="rgba(80,160,255,0.2)" strokeWidth="0.8"/>

        <text x="196" y="172"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="92"
          fontWeight="900"
          filter="url(#mrGlowFilter)"
          fontFamily="system-ui, -apple-system, sans-serif">
          喵
        </text>
        <text x="196" y="236"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="rgba(110,195,255,0.92)"
          fontSize="19"
          fontWeight="600"
          letterSpacing="4"
          fontFamily="system-ui, -apple-system, sans-serif">
          miao!
        </text>

        <rect x="184" y="299" width="25" height="22" rx="3" fill="#141E34"/>
        <rect x="162" y="319" width="69" height="8" rx="4" fill="#0C1428"/>

        <polygon points="132,392 261,392 341,758 52,758" fill="url(#mrTable)"/>
        <polygon points="150,392 240,392 270,560 120,560" fill="rgba(255,255,255,0.055)"/>
        <line x1="196" y1="392" x2="196" y2="758" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
        <polygon points="52,758 341,758 341,776 52,776" fill="#18233E"/>
        <polygon points="132,392 52,758 52,776 132,410" fill="#20304E"/>
        <polygon points="261,392 341,758 341,776 261,410" fill="#20304E"/>
        <rect x="72" y="778" width="14" height="44" rx="4" fill="#141E34"/>
        <rect x="307" y="778" width="14" height="44" rx="4" fill="#141E34"/>

        <rect x="160" y="354" width="73" height="26" rx="5" fill="#2A3C58"/>
        <rect x="163" y="332" width="67" height="22" rx="4" fill="#324868"/>
        <rect x="166" y="334" width="61" height="16" rx="3" fill="url(#chairCushion)"/>

        <rect x="118" y="782" width="157" height="36" rx="6" fill="#2A3C58"/>
        <rect x="122" y="754" width="149" height="26" rx="5" fill="#324868"/>
        <rect x="125" y="756" width="143" height="22" rx="4" fill="url(#chairCushion)"/>

        {/* 左侧椅子 - 透视侧面，靠背在左（外侧），座面朝桌子延伸 */}
        {chairYs.map((cy, i) => {
          const t = (cy - 392) / (758 - 392);
          const tblX = getTableLeft(cy);
          const sw = 28 + 18 * t;   // 座椅宽度
          const sd = 10 + 8 * t;    // 座椅深度（屏幕Y方向）
          const bh = 20 + 14 * t;   // 靠背高度
          const bw = 4 + 2 * t;     // 靠背厚度
          const gap = 6;
          // 座椅四边形（从桌边向左延伸，轻微梯形透视）
          const x0 = tblX - gap;
          const x1 = tblX - gap - sw;
          return (
            <g key={`lc${i}`}>
              {/* 座面 */}
              <polygon
                points={`${x0},${cy - sd * 0.45} ${x1},${cy - sd * 0.55} ${x1},${cy + sd * 0.55} ${x0},${cy + sd * 0.45}`}
                fill="#324868" stroke="#1A2840" strokeWidth="0.6"
              />
              <polygon
                points={`${x0 - 2},${cy - sd * 0.32} ${x1 + 4},${cy - sd * 0.42} ${x1 + 4},${cy + sd * 0.42} ${x0 - 2},${cy + sd * 0.32}`}
                fill="url(#chairCushion)" opacity="0.85"
              />
              {/* 靠背（在座椅外侧左边，垂直立起） */}
              <polygon
                points={`${x1 - bw},${cy - sd * 0.55 - bh} ${x1},${cy - sd * 0.55 - bh} ${x1},${cy + sd * 0.55} ${x1 - bw},${cy + sd * 0.55}`}
                fill="#3E547A" stroke="#1A2840" strokeWidth="0.6"
              />
              <polygon
                points={`${x1 - bw + 1},${cy - sd * 0.55 - bh + 2} ${x1 - 1},${cy - sd * 0.55 - bh + 2} ${x1 - 1},${cy + sd * 0.45} ${x1 - bw + 1},${cy + sd * 0.45}`}
                fill="url(#chairCushion)" opacity="0.6"
              />
            </g>
          );
        })}

        {/* 右侧椅子 - 透视侧面，靠背在右（外侧），座面朝桌子延伸 */}
        {chairYs.map((cy, i) => {
          const t = (cy - 392) / (758 - 392);
          const tblX = getTableRight(cy);
          const sw = 28 + 18 * t;
          const sd = 10 + 8 * t;
          const bh = 20 + 14 * t;
          const bw = 4 + 2 * t;
          const gap = 6;
          const x0 = tblX + gap;
          const x1 = tblX + gap + sw;
          return (
            <g key={`rc${i}`}>
              {/* 座面 */}
              <polygon
                points={`${x0},${cy - sd * 0.45} ${x1},${cy - sd * 0.55} ${x1},${cy + sd * 0.55} ${x0},${cy + sd * 0.45}`}
                fill="#324868" stroke="#1A2840" strokeWidth="0.6"
              />
              <polygon
                points={`${x0 + 2},${cy - sd * 0.32} ${x1 - 4},${cy - sd * 0.42} ${x1 - 4},${cy + sd * 0.42} ${x0 + 2},${cy + sd * 0.32}`}
                fill="url(#chairCushion)" opacity="0.85"
              />
              {/* 靠背（在座椅外侧右边，垂直立起） */}
              <polygon
                points={`${x1},${cy - sd * 0.55 - bh} ${x1 + bw},${cy - sd * 0.55 - bh} ${x1 + bw},${cy + sd * 0.55} ${x1},${cy + sd * 0.55}`}
                fill="#3E547A" stroke="#1A2840" strokeWidth="0.6"
              />
              <polygon
                points={`${x1 + 1},${cy - sd * 0.55 - bh + 2} ${x1 + bw - 1},${cy - sd * 0.55 - bh + 2} ${x1 + bw - 1},${cy + sd * 0.45} ${x1 + 1},${cy + sd * 0.45}`}
                fill="url(#chairCushion)" opacity="0.6"
              />
            </g>
          );
        })}

        <g transform="translate(12, 298)">
          <rect x="4" y="26" width="26" height="26" rx="4" fill="#5E6E40" stroke="#4A5C32" strokeWidth="1"/>
          <rect x="7" y="28" width="20" height="10" rx="2" fill="#72884C"/>
          <ellipse cx="17" cy="18" rx="17" ry="14" fill="#527A36"/>
          <ellipse cx="8" cy="24" rx="11" ry="9" fill="#466830"/>
          <ellipse cx="26" cy="24" rx="11" ry="9" fill="#466830"/>
          <ellipse cx="17" cy="10" rx="9" ry="11" fill="#5A8A3A"/>
        </g>
        <g transform="translate(355, 298)">
          <rect x="4" y="26" width="26" height="26" rx="4" fill="#5E6E40" stroke="#4A5C32" strokeWidth="1"/>
          <rect x="7" y="28" width="20" height="10" rx="2" fill="#72884C"/>
          <ellipse cx="17" cy="18" rx="17" ry="14" fill="#527A36"/>
          <ellipse cx="8" cy="24" rx="11" ry="9" fill="#466830"/>
          <ellipse cx="26" cy="24" rx="11" ry="9" fill="#466830"/>
          <ellipse cx="17" cy="10" rx="9" ry="11" fill="#5A8A3A"/>
        </g>

        <rect x="10" y="52" width="58" height="228" rx="6" fill="rgba(200,228,255,0.18)" stroke="rgba(160,196,230,0.4)" strokeWidth="1"/>
        <line x1="39" y1="52" x2="39" y2="280" stroke="rgba(160,196,230,0.3)" strokeWidth="0.8"/>
        <line x1="10" y1="166" x2="68" y2="166" stroke="rgba(160,196,230,0.3)" strokeWidth="0.8"/>
        <rect x="325" y="52" width="58" height="228" rx="6" fill="rgba(200,228,255,0.18)" stroke="rgba(160,196,230,0.4)" strokeWidth="1"/>
        <line x1="354" y1="52" x2="354" y2="280" stroke="rgba(160,196,230,0.3)" strokeWidth="0.8"/>
        <line x1="325" y1="166" x2="383" y2="166" stroke="rgba(160,196,230,0.3)" strokeWidth="0.8"/>
      </svg>
    );
  };

  // ========= 厨房 SVG 背景 - 锅往下放，调料合理排布，英文标注 =========
  const KitchenBackground = () => (
    <svg
      viewBox="0 0 393 852"
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ktWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF9F0"/>
          <stop offset="100%" stopColor="#FFE8CC"/>
        </linearGradient>
        <linearGradient id="ktFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0DABB"/>
          <stop offset="100%" stopColor="#DEC4A0"/>
        </linearGradient>
        <linearGradient id="ktCounter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAD5B0"/>
          <stop offset="100%" stopColor="#D6BF96"/>
        </linearGradient>
        <linearGradient id="ktHood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#707070"/>
          <stop offset="100%" stopColor="#4A4A4A"/>
        </linearGradient>
        <radialGradient id="wokInner" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#3E3E3E"/>
          <stop offset="45%" stopColor="#1C1C1C"/>
          <stop offset="100%" stopColor="#060606"/>
        </radialGradient>
        <radialGradient id="burnerRad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#888888"/>
          <stop offset="65%" stopColor="#565656"/>
          <stop offset="100%" stopColor="#3A3A3A"/>
        </radialGradient>
        <radialGradient id="flameGrad1" cx="50%" cy="85%" r="60%">
          <stop offset="0%" stopColor="#FFE000"/>
          <stop offset="55%" stopColor="#FF7300"/>
          <stop offset="100%" stopColor="#FF2200"/>
        </radialGradient>
        <radialGradient id="flameGrad2" cx="50%" cy="85%" r="60%">
          <stop offset="0%" stopColor="#FFEE44"/>
          <stop offset="55%" stopColor="#FF9500"/>
          <stop offset="100%" stopColor="#FF4400"/>
        </radialGradient>
        <linearGradient id="darkBottle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2A1205"/>
          <stop offset="100%" stopColor="#3E1F08"/>
        </linearGradient>
        <linearGradient id="amberBottle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C47010"/>
          <stop offset="100%" stopColor="#E8880A"/>
        </linearGradient>
        <linearGradient id="saltJar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0F0F0"/>
          <stop offset="100%" stopColor="#D8D8D8"/>
        </linearGradient>
        <linearGradient id="vinegarBottle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6B3A14"/>
          <stop offset="100%" stopColor="#8A5030"/>
        </linearGradient>
        <linearGradient id="spiceJar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8A020"/>
          <stop offset="100%" stopColor="#C07810"/>
        </linearGradient>
      </defs>

      {/* === 墙壁背景 === */}
      <rect width="393" height="852" fill="url(#ktWall)"/>

      {/* 墙面瓷砖格线 */}
      {[0, 64, 128, 192, 256, 320, 384, 448].filter(y => y <= 468).map(y => (
        <line key={`ht${y}`} x1="0" y1={y} x2="393" y2={y} stroke="rgba(195,170,135,0.38)" strokeWidth="0.9"/>
      ))}
      {[0, 66, 132, 197, 263, 328, 393].map(x => (
        <line key={`vt${x}`} x1={x} y1={0} x2={x} y2={468} stroke="rgba(195,170,135,0.38)" strokeWidth="0.9"/>
      ))}

      {/* === 抽油烟机 === */}
      <polygon points="88,0 305,0 272,185 121,185" fill="url(#ktHood)"/>
      <polygon points="97,0 295,0 290,8 103,8" fill="rgba(255,255,255,0.14)"/>
      <rect x="121" y="174" width="151" height="16" rx="3" fill="#3C3C3C"/>
      {[128, 150, 172, 196, 220, 242, 264].map(x => (
        <rect key={`vent${x}`} x={x} y={179} width="13" height="5" rx="2.5" fill="#2A2A2A"/>
      ))}
      <rect x="136" y="188" width="121" height="9" rx="3" fill="rgba(255,245,185,0.85)"/>
      <rect x="152" y="145" width="89" height="22" rx="5" fill="#585858"/>
      <circle cx="168" cy="156" r="4.5" fill="#444"/>
      <circle cx="186" cy="156" r="4.5" fill="#FF3B30"/>
      <circle cx="204" cy="156" r="4.5" fill="#34C759"/>
      <circle cx="222" cy="156" r="4.5" fill="#444"/>

      {/* === 台面 === */}
      <rect x="0" y="468" width="393" height="28" fill="url(#ktCounter)" stroke="#C4A878" strokeWidth="1"/>
      <rect x="0" y="496" width="393" height="16" fill="#C8AE88"/>
      <rect x="0" y="512" width="393" height="340" fill="url(#ktFloor)"/>

      {/* 橱柜门 */}
      {[[8, 512, 92, 138], [108, 512, 92, 138], [208, 512, 92, 138], [308, 512, 78, 138]].map(([x, y, w, h], i) => (
        <g key={`cab${i}`}>
          <rect x={x} y={y} width={w} height={h} rx="3" fill="#E4CFA2" stroke="#C8A870" strokeWidth="1"/>
          <circle cx={x + w / 2} cy={y + h / 2} r="5.5" fill="#B89060"/>
        </g>
      ))}

      {/* === 灶台面板 === */}
      <rect x="72" y="335" width="249" height="138" rx="9" fill="#585858" stroke="#3A3A3A" strokeWidth="2"/>
      <rect x="76" y="339" width="241" height="6" rx="3" fill="rgba(255,255,255,0.09)"/>

      {/* 灶台旋钮 */}
      {[110, 283].map((x, i) => (
        <g key={`knob${i}`}>
          <circle cx={x} cy={358} r={13} fill="#4A4A4A" stroke="#3A3A3A" strokeWidth="1.5"/>
          <circle cx={x} cy={358} r={7} fill="#5A5A5A"/>
          <line x1={x} y1={345} x2={x} y2={352} stroke="#FF9500" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
      ))}

      {/* === 燃烧环 === */}
      <ellipse cx="196" cy="430" rx="82" ry="30" fill="url(#burnerRad)"/>
      <ellipse cx="196" cy="430" rx="68" ry="24" fill="#484848"/>
      <ellipse cx="196" cy="430" rx="52" ry="18" fill="#3C3C3C"/>
      <ellipse cx="196" cy="430" rx="36" ry="12" fill="#2E2E2E"/>
      <ellipse cx="196" cy="430" rx="18" ry="7" fill="#242424"/>
      <circle cx="196" cy="430" r="5" fill="#666"/>

      {/* === 火焰 === */}
      {[-72,-54,-36,-18,0,18,36,54,72].map((dx, i) => {
        const h = 18 + (i % 3) * 6;
        const angle = (dx / 72) * 30;
        return (
          <ellipse key={`fl${i}`}
            cx={196 + dx} cy={412 - h / 2}
            rx={7} ry={h / 2}
            fill={i % 2 === 0 ? 'url(#flameGrad1)' : 'url(#flameGrad2)'}
            transform={`rotate(${angle} ${196 + dx} ${430})`}
            opacity={0.92}
          />
        );
      })}

      {/* === 大炒锅 (下移至更贴近灶台) === */}
      {/* 锅影 */}
      <ellipse cx="197" cy="492" rx="102" ry="22" fill="rgba(0,0,0,0.30)"/>

      {/* 锅体下半 */}
      <path d="M 102,400 Q 102,490 196,508 Q 290,490 290,400" fill="#111111"/>
      <path d="M 102,398 Q 102,488 196,506 Q 290,488 290,398" fill="#191919"/>

      {/* 锅口外圈 */}
      <ellipse cx="196" cy="398" rx="94" ry="42" fill="#111111"/>

      {/* 锅内 */}
      <ellipse cx="196" cy="398" rx="86" ry="36" fill="url(#wokInner)"/>

      {/* 锅口金属圈 */}
      <ellipse cx="196" cy="398" rx="94" ry="42" fill="none" stroke="#2E2E2E" strokeWidth="9"/>
      <ellipse cx="196" cy="398" rx="94" ry="42" fill="none" stroke="#484848" strokeWidth="2"/>

      {/* 锅内反光 */}
      <ellipse cx="165" cy="380" rx="22" ry="9" fill="rgba(255,255,255,0.11)"/>
      <ellipse cx="222" cy="412" rx="10" ry="4" fill="rgba(255,255,255,0.05)"/>

      {/* 锅沿高光 */}
      <path d="M 196,356 A 94,42 0 0,1 272,382" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" strokeLinecap="round"/>

      {/* 左把手 */}
      <rect x="8" y="388" width="94" height="20" rx="10" fill="#222222" stroke="#111" strokeWidth="1.5"/>
      <rect x="13" y="392" width="84" height="12" rx="6" fill="#2E2E2E"/>
      <rect x="18" y="394" width="62" height="8" rx="4" fill="#363636"/>

      {/* 右把手 */}
      <rect x="291" y="388" width="94" height="20" rx="10" fill="#222222" stroke="#111" strokeWidth="1.5"/>
      <rect x="296" y="392" width="84" height="12" rx="6" fill="#2E2E2E"/>
      <rect x="313" y="394" width="62" height="8" rx="4" fill="#363636"/>

      {/* ===== 左侧调料区 (靠近灶台后方) ===== */}

      {/* SOY SAUCE - 酱油高瓶 (左后) */}
      <g transform="translate(10, 320)">
        <ellipse cx="16" cy="145" rx="16" ry="6" fill="rgba(0,0,0,0.22)"/>
        {/* 瓶身 */}
        <rect x="0" y="30" width="32" height="115" rx="8" fill="url(#darkBottle)"/>
        {/* 高光 */}
        <rect x="3" y="33" width="7" height="80" rx="3.5" fill="rgba(255,255,255,0.08)"/>
        {/* 标签 */}
        <rect x="3" y="58" width="26" height="58" rx="4" fill="#CC2A00"/>
        <text x="16" y="80" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">SOY</text>
        <text x="16" y="92" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">SAUCE</text>
        {/* 瓶颈 */}
        <rect x="9" y="10" width="14" height="22" rx="4" fill="#1A0A02"/>
        {/* 瓶口 */}
        <rect x="11" y="0" width="10" height="12" rx="3" fill="#0E0602"/>
        <ellipse cx="16" cy="0" rx="5" ry="2.5" fill="#220D03"/>
      </g>

      {/* CHILI OIL - 辣椒油小瓶 (左中) */}
      <g transform="translate(50, 355)">
        <ellipse cx="15" cy="108" rx="15" ry="6" fill="rgba(0,0,0,0.18)"/>
        <rect x="0" y="18" width="30" height="90" rx="8" fill="#AA1800"/>
        <rect x="2" y="21" width="7" height="65" rx="3.5" fill="rgba(255,255,255,0.15)"/>
        <rect x="2" y="38" width="26" height="48" rx="3" fill="#FF3300" opacity="0.5"/>
        <text x="15" y="58" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">CHILI</text>
        <text x="15" y="70" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">OIL</text>
        <ellipse cx="15" cy="18" rx="10" ry="5" fill="#8B1400"/>
        <ellipse cx="15" cy="14" rx="6" ry="3" fill="#720F00"/>
      </g>

      {/* SALT - 盐罐 (左前) */}
      <g transform="translate(18, 418)">
        <ellipse cx="14" cy="52" rx="14" ry="5" fill="rgba(0,0,0,0.15)"/>
        <rect x="0" y="0" width="28" height="52" rx="7" fill="url(#saltJar)"/>
        <rect x="2" y="2" width="6" height="38" rx="3" fill="rgba(255,255,255,0.5)"/>
        <rect x="2" y="14" width="24" height="26" rx="3" fill="rgba(100,150,220,0.18)"/>
        <text x="14" y="31" textAnchor="middle" fill="#4A6090" fontSize="8" fontWeight="bold" fontFamily="system-ui, sans-serif">SALT</text>
        <ellipse cx="14" cy="0" rx="9" ry="4" fill="#C8C8C8"/>
        {[6,10,14,18,22].map((hx, hi) => (
          <circle key={hi} cx={hx} cy={hi % 2 === 0 ? -1.5 : -2} r="1" fill="#888" opacity="0.7"/>
        ))}
      </g>

      {/* ===== 右侧调料区 ===== */}

      {/* COOKING OIL - 食用油高瓶 (右后，最高) */}
      <g transform="translate(348, 312)">
        <ellipse cx="18" cy="153" rx="18" ry="7" fill="rgba(0,0,0,0.22)"/>
        <rect x="0" y="32" width="36" height="121" rx="9" fill="url(#amberBottle)"/>
        <rect x="3" y="35" width="10" height="90" rx="5" fill="rgba(255,255,255,0.18)"/>
        <rect x="3" y="58" width="30" height="68" rx="4" fill="#FFF8DC" opacity="0.88"/>
        <text x="18" y="80" textAnchor="middle" fill="#8B4A00" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">COOKING</text>
        <text x="18" y="92" textAnchor="middle" fill="#8B4A00" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">OIL</text>
        <rect x="8" y="12" width="20" height="22" rx="4" fill="#B06000"/>
        <rect x="11" y="0" width="14" height="14" rx="3" fill="#984E00"/>
        <ellipse cx="18" cy="0" rx="7" ry="3.5" fill="#7E4200"/>
      </g>

      {/* VINEGAR - 醋瓶 (右中) */}
      <g transform="translate(318, 358)">
        <ellipse cx="14" cy="107" rx="14" ry="6" fill="rgba(0,0,0,0.18)"/>
        <rect x="0" y="18" width="28" height="89" rx="8" fill="url(#vinegarBottle)"/>
        <rect x="2" y="21" width="7" height="65" rx="3.5" fill="rgba(255,255,255,0.1)"/>
        <rect x="2" y="36" width="24" height="50" rx="3" fill="#8B5A2B" opacity="0.7"/>
        <text x="14" y="56" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">VINE</text>
        <text x="14" y="68" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">GAR</text>
        <rect x="6" y="5" width="16" height="15" rx="3" fill="#4A2A0E"/>
        <ellipse cx="14" cy="5" rx="8" ry="3.5" fill="#3A1E08"/>
      </g>

      {/* PEPPER - 花椒/胡椒罐 (右小) */}
      <g transform="translate(352, 400)">
        <ellipse cx="13" cy="65" rx="13" ry="5" fill="rgba(0,0,0,0.18)"/>
        <rect x="0" y="10" width="26" height="55" rx="7" fill="url(#spiceJar)"/>
        <rect x="2" y="12" width="6" height="42" rx="3" fill="rgba(255,255,255,0.2)"/>
        <rect x="2" y="22" width="22" height="32" rx="3" fill="rgba(255,255,255,0.15)"/>
        <text x="13" y="36" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">PEP</text>
        <text x="13" y="47" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="system-ui, sans-serif">PER</text>
        <ellipse cx="13" cy="10" rx="8" ry="4" fill="#A06010"/>
        {[5,9,13,17,21].map((px, pi) => (
          <circle key={pi} cx={px} cy={pi % 2 === 0 ? 8 : 7} r="0.9" fill="#804800" opacity="0.7"/>
        ))}
      </g>

      {/* === 锅铲 (右侧悬挂) === */}
      <g transform="translate(362, 190)">
        <rect x="-2" y="0" width="5" height="120" rx="2.5" fill="#8A7A60"/>
        <rect x="-2" y="0" width="5" height="12" rx="2.5" fill="#C4A878"/>
        <path d="M -10,120 Q -12,148 -8,162 L 14,162 Q 18,148 16,120 Z" fill="#666" stroke="#444" strokeWidth="1.5"/>
        <line x1="3" y1="125" x2="3" y2="160" stroke="#555" strokeWidth="1"/>
        {[3, 6, 9].map(pi => (
          <ellipse key={pi} cx="0" cy={130 + pi * 10} rx="6" ry="2" fill="none" stroke="#777" strokeWidth="0.8"/>
        ))}
      </g>
      <rect x="352" y="183" width="25" height="5" rx="2.5" fill="#888"/>
      <circle cx="360" cy="186" r="3" fill="#999"/>

      {/* === 右侧挂钩上的网篮/洋葱 === */}
      <g transform="translate(8, 190)">
        {/* 挂钩 */}
        <rect x="0" y="0" width="22" height="5" rx="2.5" fill="#888"/>
        <circle cx="8" cy="2.5" r="3" fill="#999"/>
        {/* 挂绳 */}
        <line x1="11" y1="5" x2="11" y2="25" stroke="#8A7060" strokeWidth="2" strokeLinecap="round"/>
        {/* 洋葱 1 */}
        <ellipse cx="11" cy="40" rx="12" ry="15" fill="#D4882A"/>
        <ellipse cx="11" cy="33" rx="6" ry="5" fill="#C07020"/>
        <line x1="11" y1="25" x2="11" y2="30" stroke="#6A8440" strokeWidth="2" strokeLinecap="round"/>
        {/* 洋葱纹 */}
        <path d="M 3,36 Q 11,28 19,36" fill="none" stroke="#C07020" strokeWidth="1" opacity="0.6"/>
        <path d="M 2,42 Q 11,34 20,42" fill="none" stroke="#C07020" strokeWidth="1" opacity="0.5"/>
        {/* 洋葱 2 (悬挂) */}
        <line x1="11" y1="55" x2="11" y2="72" stroke="#8A7060" strokeWidth="1.5" strokeLinecap="round"/>
        <ellipse cx="11" cy="85" rx="10" ry="13" fill="#C87A20"/>
        <ellipse cx="11" cy="79" rx="5" ry="4" fill="#B06818"/>
        <path d="M 4,80 Q 11,73 18,80" fill="none" stroke="#A05E14" strokeWidth="1" opacity="0.6"/>
      </g>
    </svg>
  );

  // 厨房蒸汽动画
  const CookingSteam = () => (
    <>
      {Array.from({ length: 7 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${42 + (i % 4) * 4}%`,
            bottom: '49%',
            width: '20px',
            height: '20px',
            background: 'rgba(255,255,255,0.22)',
            filter: 'blur(7px)',
          }}
          animate={{
            y: [0, -120, -210],
            x: [(i % 2 === 0 ? -1 : 1) * 8, (i % 2 === 0 ? -1 : 1) * 24, 0],
            scale: [0.4, 1.8, 2.4],
            opacity: [0.78, 0.48, 0],
          }}
          transition={{
            duration: 3.2 + (i % 2) * 0.9,
            repeat: Infinity,
            delay: i * 0.48,
            ease: 'easeOut',
          }}
        />
      ))}
    </>
  );

  // 会议室屏幕微闪
  const MeetingScreenFlicker = () => (
    <motion.div
      className="absolute"
      style={{
        top: '5.5%', left: '23%', width: '54%', height: '28%',
        background: 'rgba(35,110,255,0.05)',
        borderRadius: '6px',
        pointerEvents: 'none',
      }}
      animate={{ opacity: [0.4, 1, 0.55, 1, 0.4] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
    />
  );

  const renderAnimation = () => {
    switch (scene) {
      case 'ocean':
        return <><OceanBubbles /><OceanFish /></>;
      case 'arctic':
        return <ArcticOverlay />;
      case 'space':
        return <><SpaceStars /><SpacePlanets /></>;
      case 'cooking':
        return <><KitchenBackground /><CookingSteam /></>;
      case 'meeting':
        return <><MeetingRoomBackground /><MeetingScreenFlicker /></>;
      case 'indoor':
        return <IndoorDust />;
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {renderAnimation()}
    </div>
  );
}
