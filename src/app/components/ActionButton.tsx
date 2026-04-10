import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { ReactNode, isValidElement, useState } from 'react';

interface ActionButtonProps {
  icon: LucideIcon | ReactNode;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'accent';
  label?: string; // 新增：悬停时显示的标签
}

export function ActionButton({ icon, onClick, disabled = false, variant = 'default', label }: ActionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  // Check if icon is already a rendered React element
  const IconComponent = isValidElement(icon) ? () => icon : icon as LucideIcon;
  
  return (
    <div className="relative">
      {/* 悬停标签 */}
      {label && isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-gray-800 text-white text-xs rounded-lg whitespace-nowrap z-10"
        >
          {label}
          {/* 小三角 */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
            <div className="border-4 border-transparent border-t-gray-800"></div>
          </div>
        </motion.div>
      )}
      
      <motion.button
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -2 }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        transition={{ duration: 0.2 }}
        className={`
          relative w-16 h-16 rounded-2xl 
          ${variant === 'accent' 
            ? 'bg-gradient-to-br from-blue-400 to-blue-500' 
            : 'bg-white'
          }
          shadow-md
          flex items-center justify-center
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg active:shadow-sm'}
          transition-shadow duration-200
        `}
      >
        {/* Icon - 统一尺寸 */}
        <div className={variant === 'accent' ? 'text-white' : 'text-gray-700'}>
          {isValidElement(icon) ? (
            <div className="w-8 h-8 flex items-center justify-center">{icon}</div>
          ) : (
            <IconComponent className="w-8 h-8" strokeWidth={1.8} />
          )}
        </div>
        
        {/* Subtle highlight */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
      </motion.button>
    </div>
  );
}