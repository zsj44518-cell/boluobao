import { motion } from 'motion/react';

interface CircularProgressProps {
  value: number;
  label: string;
  emoji: string;
  color: string;
  textColor?: 'white' | 'black';
}

// 状态文字映射
const getStatusText = (label: string, value: number): string => {
  if (label === '心情') {
    if (value === 100) return '彻底疯狂';
    if (value >= 80) return '美得冒泡';
    if (value >= 60) return 'just ok';
    if (value >= 20) return '无聊';
    return '讨厌讨厌讨厌';
  } else if (label === '清洁') {
    if (value === 100) return '一尘不染';
    if (value >= 80) return '干净清爽';
    if (value >= 60) return '还算整洁';
    if (value >= 20) return '有点脏';
    return '臭臭臭臭';
  } else if (label === '饱腹') {
    if (value === 100) return '撑死了';
    if (value >= 80) return '饱饱的';
    if (value >= 60) return '刚刚好';
    if (value >= 20) return '有点饿';
    return '饿扁了';
  }
  return '';
};

export function CircularProgress({ value, label, emoji, color, textColor = 'black' }: CircularProgressProps) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const getGradientId = () => `gradient-${label}`;
  
  const getGradientColors = () => {
    switch (color) {
      case 'blue':
        return { start: '#60A5FA', end: '#3B82F6' };
      case 'green':
        return { start: '#34D399', end: '#10B981' };
      case 'purple':
        return { start: '#A78BFA', end: '#8B5CF6' };
      default:
        return { start: '#60A5FA', end: '#3B82F6' };
    }
  };

  const colors = getGradientColors();
  const statusText = getStatusText(label, value);

  return (
    <div className="flex flex-col items-center gap-1.5">
      {/* 圆形进度环 */}
      <div className="relative w-14 h-14 flex-shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 60 60">
          <defs>
            <linearGradient id={getGradientId()} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colors.start} />
              <stop offset="100%" stopColor={colors.end} />
            </linearGradient>
          </defs>
          
          {/* Background circle */}
          <circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-gray-200"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke={`url(#${getGradientId()})`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        
        {/* Center emoji */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl">{emoji}</span>
        </div>
      </div>
      
      {/* 下方文字信息 */}
      <div className="flex flex-col items-center">
        <p className={`text-[11px] font-medium ${textColor === 'white' ? 'text-white/90' : 'text-gray-600'}`}>{label}</p>
        <p className={`text-base font-semibold ${textColor === 'white' ? 'text-white drop-shadow-lg' : 'text-gray-900'}`}>{Math.round(value)}%</p>
        <p className={`text-[10px] text-center leading-tight ${textColor === 'white' ? 'text-white/80 drop-shadow' : 'text-gray-500'}`}>{statusText}</p>
      </div>
    </div>
  );
}