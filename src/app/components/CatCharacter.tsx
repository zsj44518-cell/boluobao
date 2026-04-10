import { motion } from 'motion/react';
import { Heart, Loader2, Cloud, Sparkles, Angry as AngryIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

type CatState = 'normal' | 'drinking' | 'eating-treat' | 'bored' | 'dirty' | 'playing' | 'after-cleaning' | 'sleeping' | 'angry' | 'gift';

interface CatCharacterProps {
  state: CatState;
  name: string;
  useRealImage?: boolean;
  onInteract?: () => void;
  mood?: number; // 新增：心情值，用于判断是否显示gift图片
}

export function CatCharacter({ state, name, useRealImage = false, onInteract, mood = 0 }: CatCharacterProps) {
  const [imageError, setImageError] = useState(false);
  // 刷新页面时随机选择变体（包括gift图）
  const [randomVariant] = useState(() => Math.floor(Math.random() * 10));
  
  // 🎯 新增：鼠标位置追踪
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  // 🎯 新增：抚摸触发的爱心粒子效果
  const [petHearts, setPetHearts] = useState<Array<{ id: number; x: number; y: number; type: 'heart' | 'star' }>>([]);

  // 🎯 新增：拖动和缩放功能
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [bounceAnimation, setBounceAnimation] = useState(false);
  const lastTapRef = useRef<number>(0);
  const touchStartRef = useRef<{ distance: number; scale: number } | null>(null);

  // 🎯 新增：爱心/星星交替显示
  const [particleType, setParticleType] = useState<'heart' | 'star'>('heart');

  // 鼠标移动事件监听
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // 计算鼠标相对于猫咪中心的位置（归一化到-1到1）
      const x = (e.clientX - centerX) / (rect.width / 2);
      const y = (e.clientY - centerY) / (rect.height / 2);
      
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 🎯 双指缩放处理
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // 双指开始
      e.preventDefault();
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      touchStartRef.current = { distance, scale };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartRef.current) {
      // 双指缩放
      e.preventDefault();
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      
      const newScale = touchStartRef.current.scale * (distance / touchStartRef.current.distance);
      setScale(Math.min(5, Math.max(0.5, newScale))); // 限制在0.5-5倍之间
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
  };

  // 🎯 双击检测
  const handleDoubleTap = () => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapRef.current;
    
    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      // 双击触发Q弹动画
      setBounceAnimation(true);
      setTimeout(() => setBounceAnimation(false), 800);
    }
    
    lastTapRef.current = now;
  };

  // 图片路径映射（支持多张随机图片）
  const getImagePath = () => {
    const catFolder = name === '菠萝包' ? 'boluobao' : 'naihuangbao';
    
    // 心情值100%时，刷新页面随机显示gift图片
    if (mood >= 100 && state === 'normal') {
      const giftNum = (randomVariant % 3) + 1; // 1, 2, 3
      const path = `/images/cats/${catFolder}/gift${giftNum}.png`;
      console.log('🎁 心情100%惊喜图片:', path);
      return path;
    }
    
    // 状态映射（支持多图片随机）
    let filename = '';
    switch (state) {
      case 'normal': {
        // 3张normal图随机
        const normalIndex = randomVariant % 3;
        filename = normalIndex === 0 ? 'normal1' : normalIndex === 1 ? 'normal2' : 'normal3';
        break;
      }
      case 'playing': {
        // 3张playing图随机
        const playingIndex = randomVariant % 3;
        filename = playingIndex === 0 ? 'playing1' : playingIndex === 1 ? 'playing2' : 'playing3';
        break;
      }
      case 'sleeping':
        filename = randomVariant % 2 === 0 ? 'sleeping1' : 'sleeping2';
        break;
      case 'bored':
        filename = randomVariant % 2 === 0 ? 'bored1' : 'bored2';
        break;
      case 'drinking':
        // 喝水用cute可爱图
        filename = 'cute';
        break;
      case 'eating-treat':
        // 吃冻干用eating1/eating2随机
        filename = randomVariant % 2 === 0 ? 'eating1' : 'eating2';
        break;
      case 'dirty':
        // 洗澡讨厌用hate图
        filename = 'hate';
        break;
      case 'after-cleaning':
        filename = 'cleaning';
        break;
      case 'angry':
        // 生气随机显示angry或hate
        filename = randomVariant % 2 === 0 ? 'angry' : 'hate';
        break;
      default:
        filename = 'normal1';
    }
    
    const path = `/images/cats/${catFolder}/${filename}.png`;
    console.log('🐱 图片路径:', path);
    return path;
  };

  // 重置图片错误状态当 state 或 name 改变
  useEffect(() => {
    setImageError(false);
  }, [state, name]);

  // 🎯 处理点击抚摸，生成爱心粒子
  const handlePetClick = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100; // 转换为百分比
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // 🎯 切换粒子类型：爱心和星星交替
    const currentType = particleType;
    setParticleType(currentType === 'heart' ? 'star' : 'heart');
    
    // 生成5-8个随机粒子
    const particleCount = 5 + Math.floor(Math.random() * 4);
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 20, // 随机散开±10%
      y: y + (Math.random() - 0.5) * 20,
      type: currentType, // 保存当前类型
    }));
    
    setPetHearts(prev => [...prev, ...newParticles] as any);
    
    // 1.5秒后移除这些粒子
    setTimeout(() => {
      setPetHearts(prev => prev.filter(particle => !newParticles.find(p => p.id === particle.id)));
    }, 1500);
    
    // 调用原有的交互回调
    onInteract?.();
  };

  const renderStatusIcons = () => {
    switch (state) {
      case 'bored':
        return (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2"
          >
            <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
          </motion.div>
        );
      
      case 'dirty':
        return (
          <>
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: [0.4, 0.7, 0.4], x: [-10, -5, -10] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -left-8 top-8"
            >
              <Cloud className="w-5 h-5 text-gray-300 fill-gray-200" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: [0.5, 0.8, 0.5], x: [10, 5, 10] }}
              transition={{ duration: 2.3, repeat: Infinity }}
              className="absolute -right-6 top-12"
            >
              <Cloud className="w-4 h-4 text-gray-300 fill-gray-200" />
            </motion.div>
          </>
        );
      
      case 'drinking':
        return (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [0, -30, -50],
                  scale: [0.5, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.6,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${40 + i * 10}%`,
                  top: '20%',
                }}
              >
                <Heart className="w-5 h-5 text-pink-400 fill-pink-300" />
              </motion.div>
            ))}
          </>
        );
      
      case 'eating-treat':
        return (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={`heart-${i}`}
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [0, -40, -60],
                  scale: [0.5, 1.2, 0.8],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.4,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${30 + i * 10}%`,
                  top: '10%',
                }}
              >
                <Heart className="w-6 h-6 text-pink-400 fill-pink-300" />
              </motion.div>
            ))}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`spark-${i}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [0, -30],
                  scale: [0, 1.5, 0],
                  rotate: [0, 180],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.5,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${35 + i * 15}%`,
                  top: '25%',
                }}
              >
                <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-300" />
              </motion.div>
            ))}
          </>
        );
      
      case 'playing':
        return (
          <>
            {[...Array(2)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [0, -25],
                  x: i === 0 ? [-10, -5] : [10, 5],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.7,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: i === 0 ? '20%' : '70%',
                  top: '30%',
                }}
              >
                <Heart className="w-5 h-5 text-pink-400 fill-pink-300" />
              </motion.div>
            ))}
          </>
        );
      
      case 'after-cleaning':
        return (
          <>
            {/* 铲子铲走金块动画 */}
            {[...Array(2)].map((_, i) => (
              <motion.div
                key={`shovel-${i}`}
                initial={{ opacity: 0, x: 0, y: 50, rotate: -20 }}
                animate={{ 
                  opacity: [0, 1, 1, 0],
                  x: [0, -30, -60],
                  y: [50, 40, 30],
                  rotate: [-20, -10, 0],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 1.2,
                  repeat: Infinity,
                }}
                className="absolute text-4xl"
                style={{
                  left: '45%',
                  bottom: '0%',
                }}
              >
                💩
              </motion.div>
            ))}
            {/* 铲子工具 */}
            <motion.div
              initial={{ opacity: 0, x: 20, rotate: 30 }}
              animate={{ 
                opacity: [0, 1, 1, 0],
                x: [20, -10, -40],
                y: [40, 35, 30],
                rotate: [30, 10, -10],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
              className="absolute text-3xl"
              style={{
                left: '50%',
                bottom: '5%',
              }}
            >
              🪏
            </motion.div>
            {/* 爱心和星星 */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`heart-${i}`}
                initial={{ opacity: 0, y: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [0, -35],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.4,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${35 + i * 10}%`,
                  top: '15%',
                }}
              >
                <Heart className="w-5 h-5 text-pink-400 fill-pink-300" />
              </motion.div>
            ))}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0, 0.8, 0],
                  y: [0, -20],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.8,
                  delay: i * 0.5,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${40 + i * 8}%`,
                  top: '25%',
                }}
              >
                <Sparkles className="w-3 h-3 text-amber-400 fill-amber-300" />
              </motion.div>
            ))}
          </>
        );
      
      case 'angry':
        return (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2"
          >
            <AngryIcon className="w-6 h-6 text-red-500" />
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  const getCatPose = () => {
    // 始终使用真实图片，如果加载失败就用normal1
    const imagePath = imageError ? `/images/cats/${name === '菠萝包' ? 'boluobao' : 'naihuangbao'}/normal1.png` : getImagePath();
    
    // 🎯 根据状态定义3D动作参数
    const getStateAnimation = () => {
      switch (state) {
        case 'drinking':
          return {
            rotateX: [0, 15, 0], // 向前倾
            rotateZ: [0, -3, 0],
            y: [0, -10, 0],
            scale: [1, 1.05, 1],
          };
        case 'eating-treat':
          return {
            rotateX: [0, 20, 0],
            rotateZ: [0, 5, -5, 0],
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
          };
        case 'playing':
          return {
            rotateZ: [-8, 8, -8], // 左右摇晃
            rotateX: [0, -5, 0],
            y: [0, -20, 0],
            scale: [1, 1.08, 1],
          };
        case 'bored':
          return {
            rotateX: [0, -10, 0], // 垂头丧气
            rotateZ: [0, 2, -2, 0],
            y: [0, 10, 0], // 向下
            scale: [1, 0.98, 1],
          };
        case 'sleeping':
          return {
            rotateZ: [0, -15, -15], // 侧躺
            rotateX: [0, 5, 5],
            y: [0, 15, 15],
            scale: [1, 0.95, 0.95],
          };
        case 'angry':
          return {
            rotateZ: [-3, 3, -3], // 快速抖动
            rotateX: [0, -8, 0],
            y: [0, -5, 0],
            scale: [1, 1.03, 1],
          };
        case 'dirty':
          return {
            rotateZ: [0, -10, 10, 0], // 左右甩头
            rotateY: [0, -5, 5, 0],
            y: [0, -8, 0],
            scale: [1, 1.02, 1],
          };
        case 'after-cleaning':
          return {
            rotateZ: [0, 0],
            rotateX: [0, 0],
            y: [0, -12, 0], // 轻快跳跃
            scale: [1, 1.1, 1],
          };
        default: // normal
          return {
            rotateZ: [0, 1, -1, 0],
            rotateX: [0, -2, 0],
            y: [0, -8, 0],
            scale: [1, 1.03, 1],
          };
      }
    };

    const stateAnim = getStateAnimation();
    
    // 🎯 鼠标跟随的倾斜角度（视差效果）
    const tiltX = mousePosition.y * -8; // 上下倾斜 ±8度
    const tiltY = mousePosition.x * 8;  // 左右倾斜 ±8度
    
    return (
      <motion.div
        ref={containerRef}
        className="relative cursor-grab active:cursor-grabbing"
        drag
        dragMomentum={false}
        dragElastic={0.1}
        onDragEnd={(_, info) => {
          // 拖动结束后保存位置
          setPosition({
            x: position.x + info.offset.x,
            y: position.y + info.offset.y,
          });
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          handlePetClick(e);
          handleDoubleTap();
        }}
        initial={{ scale: 0.9, opacity: 0, x: position.x, y: position.y }}
        animate={{ 
          opacity: 1,
          x: position.x,
          y: position.y,
          // 🎯 双击Q弹动画
          scale: bounceAnimation 
            ? [scale, scale * 1.3, scale * 0.95, scale * 1.15, scale * 0.98, scale]
            : scale,
        }}
        transition={{ 
          x: { type: "spring", stiffness: 300, damping: 30 },
          y: { type: "spring", stiffness: 300, damping: 30 },
          scale: bounceAnimation 
            ? { duration: 0.8, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut" }
            : { type: "spring", stiffness: 200, damping: 20 },
          opacity: { duration: 0.5 }
        }}
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
          touchAction: "none", // 防止浏览器默认手势
        }}
        whileHover={{ scale: scale * 1.05 }}
        whileTap={{ scale: scale * 0.95 }}
      >
        {/* 真实猫咪图片 - 伪3D动作 */}
        <div className="relative w-64 h-64 flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <motion.img
            key={imagePath}
            src={imagePath}
            alt={`${name} - ${state}`}
            className="w-full h-full object-contain drop-shadow-2xl"
            onError={() => {
              console.error('图片加载失败:', imagePath);
              setImageError(true);
            }}
            // 🎯 状态专属3D动作
            animate={{
              ...stateAnim,
            }}
            transition={{
              duration: state === 'angry' ? 0.15 : state === 'playing' ? 0.8 : 2.5,
              repeat: Infinity,
              ease: state === 'angry' ? 'linear' : 'easeInOut',
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
          />
          
          {/* 🎯 动态3D阴影 - 跟随鼠标移动 */}
          <motion.div 
            className="absolute -bottom-4 w-48 h-6 bg-black/20 rounded-full blur-xl"
            animate={{
              x: mousePosition.x * -10,
              scaleX: 1 + Math.abs(mousePosition.x) * 0.2,
              opacity: 0.2 - Math.abs(mousePosition.y) * 0.1,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            style={{
              left: '50%',
              translateX: '-50%',
            }}
          />
        </div>

        {/* 状态图标 */}
        <div className="absolute inset-0 pointer-events-none">
          {renderStatusIcons()}
        </div>
        
        {/* 爱心粒子效果 */}
        <div className="absolute inset-0 pointer-events-none">
          {petHearts.map(heart => (
            <motion.div
              key={heart.id}
              className="absolute"
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
              }}
            >
              {heart.type === 'heart' ? (
                <Heart className="w-5 h-5 text-pink-400 fill-pink-300" />
              ) : (
                <Sparkles className="w-5 h-5 text-amber-400 fill-amber-300" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="flex items-center justify-center">
      {getCatPose()}
    </div>
  );
}