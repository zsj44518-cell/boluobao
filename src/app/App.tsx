import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Moon, Sun, Pause, Play, Palette } from 'lucide-react';
import { CatCharacter } from './components/CatCharacter';
import { CircularProgress } from './components/CircularProgress';
import { ActionButton } from './components/ActionButton';
import { Toast } from './components/Toast';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { getRandomEvent, type HiddenStats, type GameEvent } from './utils/events';
import { EventModal } from './components/EventModal';
import { StatsChangeToast } from './components/StatsChangeToast';
import { CatProfile } from './components/CatProfile';

type CatName = '菠萝包' | '奶黄包';
type CatState = 'normal' | 'drinking' | 'eating-treat' | 'bored' | 'dirty' | 'playing' | 'after-cleaning' | 'sleeping' | 'angry';
type ThemeMode = 'light' | 'dark';
type SceneType = 'space' | 'indoor' | 'meeting' | 'cooking' | 'ocean' | 'arctic';

interface CatStats {
  mood: number;
  clean: number;
  full: number;
}

// 🎯 新增：隐藏属性接口
interface HiddenStats {
  intimacy: number;      // 亲密度
  intelligence: number;  // 智力
  wildness: number;      // 野性
  dependency: number;    // 依赖度
  curiosity: number;     // 好奇心
}

// 🎯 事件接口
interface GameEvent {
  id: string;
  title: string;
  description: string;
  options: {
    text: string;
    effects: Partial<HiddenStats> & { weight?: number };
  }[];
  sceneRequired?: SceneType; // 特定场景才触发
  conditionCheck?: (stats: HiddenStats) => boolean; // 特殊条件
}

export default function App() {
  const [selectedCat, setSelectedCat] = useState<CatName>('菠萝包');
  const [catState, setCatState] = useState<CatState>('normal');
  const [showSettings, setShowSettings] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [currentScene, setCurrentScene] = useState<SceneType | null>(null);
  
  // 🎯 体重系统
  const [catWeights, setCatWeights] = useState({
    '菠萝包': 4.6,
    '奶黄包': 2.3
  });
  const [showAchievement, setShowAchievement] = useState(false);
  const [achievementText, setAchievementText] = useState({ title: '', desc: '', icon: '' });
  const [showWaterEffect, setShowWaterEffect] = useState(false);
  
  // 🎯 新增：隐藏属性
  const [hiddenStats, setHiddenStats] = useState<HiddenStats>({
    intimacy: 50,
    intelligence: 30,
    wildness: 40,
    dependency: 60,
    curiosity: 50,
  });
  
  // 🎯 新增：事件系统
  const [showEvent, setShowEvent] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [eventsPaused, setEventsPaused] = useState(false); // 初始为运行状态
  const [showIntimacyWarning, setShowIntimacyWarning] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'theme' | 'profile'>('theme');
  const [firstTimeHint, setFirstTimeHint] = useState(true);
  const [eventTimerStarted, setEventTimerStarted] = useState(false); // 🎯 新增：事件计时器是否已启动
  const [usedEventIds, setUsedEventIds] = useState<string[]>([]); // 🎯 新增：已触发的事件ID列表
  const [eventCount, setEventCount] = useState(0); // 🎯 新增：事件触发次数
  
  const [stats, setStats] = useState<CatStats>({
    mood: 20,
    clean: 20,
    full: 20,
  });

  // 时间和次数控制
  const [waterCount, setWaterCount] = useState(0);
  const [lastWaterTime, setLastWaterTime] = useState<number>(0);
  const [lastFoodTime, setLastFoodTime] = useState<number>(0);
  const [lastTreatTime, setLastTreatTime] = useState<number>(0);
  const [lastBathTime, setLastBathTime] = useState<number>(0);
  const [lastLitterTime, setLastLitterTime] = useState<number>(Date.now());
  const [lastInteractionTime, setLastInteractionTime] = useState<number>(Date.now());
  
  const [showBowlClean, setShowBowlClean] = useState(false);
  
  // Toast提示
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const showMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
  };

  // 自动衰减系统
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      // 半天没互动，心情和饱腹降为0
      if (now - lastInteractionTime > 43200000) { // 12小时
        setStats(prev => ({ ...prev, mood: 0, full: 0 }));
      } else {
        // 正常衰减：半天内从100降到0
        const decayRate = 100 / 12 / 360; // 每10秒衰减的量
        setStats(prev => ({
          mood: Math.max(0, prev.mood - decayRate),
          full: Math.max(0, prev.full - decayRate),
          clean: prev.clean,
        }));
      }
      
      // 半天没铲屎，清洁降为0
      if (now - lastLitterTime > 43200000) { // 12小时
        setStats(prev => ({ ...prev, clean: 0 }));
      } else {
        const decayRate = 100 / 12 / 360;
        setStats(prev => ({
          ...prev,
          clean: Math.max(0, prev.clean - decayRate),
        }));
      }
    }, 10000); // 每10秒检查一次

    return () => clearInterval(interval);
  }, [lastInteractionTime, lastLitterTime]);

  // 🎯 事件触发系统 - 每10秒触发一次
  useEffect(() => {
    if (eventsPaused || !eventTimerStarted) return; // 🎯 只有在计时器启动后才触发
    
    const interval = setInterval(() => {
      // 如果已经有事件弹窗在显示，不触发新事件
      if (showEvent) return;
      
      // 🎯 检查是否已经完成5次事件
      if (eventCount >= 5) {
        // 触发结局判定
        calculateEnding();
        return;
      }
      
      const event = getRandomEvent(currentScene, hiddenStats, usedEventIds);
      if (event) {
        setCurrentEvent(event);
        setShowEvent(true);
        setUsedEventIds(prev => [...prev, event.id]);
        setEventCount(prev => prev + 1);
      } else {
        // 没有可用事件了，直接触发结局
        calculateEnding();
      }
    }, 10000); // 10秒触发一次

    return () => clearInterval(interval);
  }, [eventsPaused, eventTimerStarted, showEvent, currentScene, hiddenStats, usedEventIds, eventCount]); // 🎯 添加 eventCount 依赖

  // 🎯 亲密度警告检测
  useEffect(() => {
    if (hiddenStats.intimacy < 10 && hiddenStats.intimacy > 0) {
      setShowIntimacyWarning(true);
    } else {
      setShowIntimacyWarning(false);
    }
    
    // 亲密度降到0，触发离家出走结局
    if (hiddenStats.intimacy <= 0) {
      triggerEnding('离家出走');
    }
  }, [hiddenStats.intimacy]);

  // 🎯 体重小幅度浮动 - 每5秒变化一点
  useEffect(() => {
    const interval = setInterval(() => {
      setCatWeights(prev => {
        // 随机上下浮动 -0.05 到 +0.05 kg
        const fluctuation = (Math.random() - 0.5) * 0.1;
        const newWeight = Math.max(0.5, Math.min(50, prev[selectedCat] + fluctuation));
        return { ...prev, [selectedCat]: parseFloat(newWeight.toFixed(1)) };
      });
    }, 5000); // 每5秒

    return () => clearInterval(interval);
  }, [selectedCat]);

  // 🎯 初次进入提示
  useEffect(() => {
    // 如果还没选择场景，显示提示，但不自动打开设置
    if (currentScene === null) {
      setFirstTimeHint(true);
    } else {
      setFirstTimeHint(false);
    }
  }, [currentScene]);

  // 🎯 处理事件选择
  const [showStatsChange, setShowStatsChange] = useState(false);
  const [currentStatsChange, setCurrentStatsChange] = useState<Partial<HiddenStats> & { weight?: number }>({});

  const handleEventChoice = (optionIndex: number, effects: Partial<HiddenStats> & { weight?: number }) => {
    // 应用属性变化
    setHiddenStats(prev => ({
      intimacy: Math.max(0, Math.min(100, prev.intimacy + (effects.intimacy || 0))),
      intelligence: Math.max(0, Math.min(100, prev.intelligence + (effects.intelligence || 0))),
      wildness: Math.max(0, Math.min(100, prev.wildness + (effects.wildness || 0))),
      dependency: Math.max(0, Math.min(100, prev.dependency + (effects.dependency || 0))),
      curiosity: Math.max(0, Math.min(100, prev.curiosity + (effects.curiosity || 0))),
    }));
    
    // 如果有体重变化
    if (effects.weight) {
      setCatWeights(prev => {
        const newWeight = Math.min(50, prev[selectedCat] + effects.weight!);
        return { ...prev, [selectedCat]: parseFloat(newWeight.toFixed(1)) };
      });
    }
    
    // 显示属性变化提示
    setCurrentStatsChange(effects);
    setShowStatsChange(true);
    setTimeout(() => setShowStatsChange(false), 3000);
    
    // 关闭事件弹窗
    setShowEvent(false);
    setCurrentEvent(null);
  };

  // 🎯 触发结局
  const triggerEnding = (endingType: string) => {
    setEventsPaused(true);
    setShowAchievement(true);
    
    switch (endingType) {
      case '离家出走':
        setAchievementText({
          title: '💔 Game Over',
          desc: '菠萝包离家出走了...\\n你成为了没有猫的野人',
          icon: '💔'
        });
        break;
      case '完美结局':
        setAchievementText({
          title: '🎉 完美结局',
          desc: '菠萝包和你成为了最佳搭档！\\n这就是理想的猫猫生活～',
          icon: '🌟'
        });
        break;
      case '智力不足':
        setAchievementText({
          title: '😅 智力不足',
          desc: '菠萝包变成了憨憨猫\\n只会吃饭睡觉晒太阳',
          icon: '😴'
        });
        break;
      case '野性过强':
        setAchievementText({
          title: '🐯 野性觉醒',
          desc: '菠萝包觉醒了野性本能\\n回归大自然了',
          icon: '🌲'
        });
        break;
      case '依赖度过高':
        setAchievementText({
          title: '🤝 依赖结局',
          desc: '菠萝包完全离不开你\\n你们粘在一起了',
          icon: '💕'
        });
        break;
      case '好奇心不足':
        setAchievementText({
          title: '😑 佛系猫',
          desc: '菠萝包对什么都不感兴趣\\n成为了一只佛系猫',
          icon: '🧘'
        });
        break;
    }
    
    // 3秒后提供重新开始选项
    setTimeout(() => {
      if (confirm('是否重新开始？')) {
        window.location.reload();
      }
    }, 3000);
  };

  // 🎯 结局判定
  const calculateEnding = () => {
    // 根据隐藏属性值判断结局
    if (hiddenStats.intimacy < 20) {
      triggerEnding('离家出走');
    } else if (hiddenStats.intelligence < 20) {
      triggerEnding('智力不足');
    } else if (hiddenStats.wildness > 80) {
      triggerEnding('野性过强');
    } else if (hiddenStats.dependency > 80) {
      triggerEnding('依赖度过高');
    } else if (hiddenStats.curiosity < 20) {
      triggerEnding('好奇心不足');
    } else {
      triggerEnding('完美结局');
    }
  };

  // 控制洗碗按钮显示
  useEffect(() => {
    setShowBowlClean(waterCount >= 2);
  }, [waterCount]);

  // 自动状态检测：根据属性值自动切换状态
  useEffect(() => {
    // 如果正在执行某个动作，不打断
    if (['drinking', 'eating-treat', 'playing', 'after-cleaning', 'dirty'].includes(catState)) {
      return;
    }

    // 优先级1: 心情值为0，生气
    if (stats.mood <= 0) {
      setCatState('angry');
    }
    // 优先级2: 饱腹值<30%，睡觉
    else if (stats.full < 30) {
      setCatState('sleeping');
    }
    // 优先级3: 心情值<70%，无聊（提高触发频率）
    else if (stats.mood < 70) {
      setCatState('bored');
    }
    // 否则恢复正常
    else if (catState !== 'normal') {
      setCatState('normal');
    }
  }, [stats.mood, stats.full, catState]);

  const handleAction = (action: string) => {
    const now = Date.now();
    
    switch (action) {
      case 'water':
        // 30分钟冷却
        if (now - lastWaterTime < 1800000) {
          showMessage('水已经满啦～');
          return;
        }
        setCatState('drinking');
        setStats(prev => ({ ...prev, full: Math.min(100, prev.full + 10), mood: Math.min(100, prev.mood + 5) }));
        setTimeout(() => setCatState('normal'), 3000);
        setWaterCount(prev => prev + 1);
        setLastWaterTime(now);
        setLastInteractionTime(now);
        setShowWaterEffect(true);
        setTimeout(() => setShowWaterEffect(false), 3000);
        break;
      
      case 'bowl-clean':
        // 洗碗
        setStats(prev => ({ ...prev, clean: Math.min(100, prev.clean + 20), mood: Math.min(100, prev.mood + 10) }));
        setWaterCount(0);
        setLastInteractionTime(now);
        showMessage('碗洗干净啦✨');
        setTimeout(() => setCatState('normal'), 2000);
        break;
      
      case 'food':
        // 30秒冷却
        if (now - lastFoodTime < 30000) { // 30秒 = 半分钟
          showMessage('半分钟后才可以加粮哦～');
          return;
        }
        setCatState('drinking');
        setStats(prev => ({ ...prev, full: Math.min(100, prev.full + 20), mood: Math.min(100, prev.mood + 10) }));
        setTimeout(() => setCatState('normal'), 3000);
        setLastFoodTime(now);
        setLastInteractionTime(now);
        
        // 🎯 体重增加0.1kg
        setCatWeights(prev => {
          const newWeight = Math.min(50, prev[selectedCat] + 0.1);
          const updated = { ...prev, [selectedCat]: parseFloat(newWeight.toFixed(1)) };
          
          // 达到50kg显示成就
          if (newWeight >= 50 && prev[selectedCat] < 50) {
            setShowAchievement(true);
            setAchievementText({ title: '成就解锁！', desc: '🎉 养成大肥咪 🎉\n体重达到 50kg！', icon: '🏆' });
            setTimeout(() => setShowAchievement(false), 3000);
          }
          
          return updated;
        });
        break;
      
      case 'treat':
        // 1分钟冷却
        if (now - lastTreatTime < 60000) { // 60秒 = 1分钟
          showMessage('一分钟后才可以喂冻干哦～');
          return;
        }
        setCatState('eating-treat');
        setStats(prev => ({ ...prev, full: Math.min(100, prev.full + 50), mood: Math.min(100, prev.mood + 50) }));
        setTimeout(() => setCatState('normal'), 4000);
        setLastTreatTime(now);
        setLastInteractionTime(now);
        showMessage('冻干真好吃！😋');
        
        // 🎯 体重增加0.2kg
        setCatWeights(prev => {
          const newWeight = Math.min(50, prev[selectedCat] + 0.2);
          const updated = { ...prev, [selectedCat]: parseFloat(newWeight.toFixed(1)) };
          
          // 达到50kg显示成就
          if (newWeight >= 50 && prev[selectedCat] < 50) {
            setShowAchievement(true);
            setAchievementText({ title: '成就解锁！', desc: '🎉 养成大肥咪 🎉\n体重达到 50kg！', icon: '🏆' });
            setTimeout(() => setShowAchievement(false), 3000);
          }
          
          return updated;
        });
        break;
      
      case 'clean-litter':
        // 铲屎无限制
        setCatState('after-cleaning');
        setStats(prev => ({ ...prev, clean: Math.min(100, prev.clean + 30), mood: Math.min(100, prev.mood + 10) }));
        setTimeout(() => setCatState('normal'), 4000);
        setLastLitterTime(now);
        setLastInteractionTime(now);
        break;
      
      case 'pet':
        // 抚摸无限制，保持当前图片不变，触发爱心粒子效果
        setStats(prev => ({ ...prev, mood: Math.min(100, prev.mood + 30) }));
        setLastInteractionTime(now);
        // 不再显示文字，改用粒子效果
        break;
      
      case 'play':
        // 玩耍无限制
        setCatState('playing');
        setStats(prev => ({ ...prev, mood: Math.min(100, prev.mood + 30) }));
        setTimeout(() => setCatState('normal'), 5000);
        setLastInteractionTime(now);
        break;
        
      case 'bath':
        // 3天冷却
        if (now - lastBathTime < 259200000) { // 72小时
          showMessage('还不用洗澡哦～');
          return;
        }
        setCatState('dirty');
        setStats(prev => ({ ...prev, mood: Math.max(0, prev.mood - 50), clean: 100 }));
        setTimeout(() => setCatState('normal'), 5000);
        setLastBathTime(now);
        setLastInteractionTime(now);
        showMessage('讨厌洗澡！😾');
        
        // 🎯 触发水流效果
        setShowWaterEffect(true);
        setTimeout(() => setShowWaterEffect(false), 5000);
        break;
    }
  };

  // 图标组件
  const FoodBowlIcon = () => <div className="text-3xl">🥣</div>;
  const ShovelIcon = () => <div className="text-3xl">🪏</div>;
  const BallIcon = () => <div className="text-3xl">🧶</div>; // 毛线球玩具
  const WashBowlIcon = () => <div className="text-3xl">🫧</div>;
  const WaterIcon = () => <div className="text-3xl">💧</div>;
  const HandIcon = () => <div className="text-3xl">👋</div>;
  const TreatIcon = () => <div className="text-3xl">🥫</div>; // 罐头
  const BathIcon = () => <div className="text-3xl">🛁</div>;

  // 场景配置
  const scenes = {
    space: {
      name: '宇宙银河',
      bg: 'https://images.unsplash.com/photo-1548696993-1fa421cf74ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwc3BhY2UlMjBtaWxreSUyMHdheSUyMGdhbGF4eSUyMG5lYnVsYSUyMHB1cnBsZSUyMHN0YXJzJTIwY2luZW1hdGljJTIwNGt8ZW58MXx8fHwxNzc1NjQzMDIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #0a0a2e 0%, #1a0535 50%, #0c1830 100%)'
    },
    indoor: {
      name: '室内阳光',
      bg: 'https://images.unsplash.com/photo-1772797583328-f83bc3f94f80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwbWluaW1hbCUyMGphcGFuZGklMjBsaXZpbmclMjByb29tJTIwZ29sZGVuJTIwc3VubGlnaHQlMjB3YXJtJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NTY0MzAyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #f9f3ea 0%, #f5e6ce 100%)'
    },
    meeting: {
      name: '商务会议',
      bg: 'https://images.unsplash.com/photo-1771270759486-1f7703945072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBib2FyZHJvb20lMjBjb25mZXJlbmNlJTIwcm9vbSUyMHNsZWVrJTIwZGFyayUyMGludGVyaW9yfGVufDF8fHx8MTc3NTY0MzAyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #E0E8F5 0%, #C8D4EA 100%)'
    },
    cooking: {
      name: '厨房料理',
      bg: 'https://images.unsplash.com/photo-1724232550308-ce862f34a5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjaGVmJTIwa2l0Y2hlbiUyMG9wZW4lMjBmaXJlJTIwY29va2luZyUyMGZsYW1lcyUyMGRyYW1hdGljfGVufDF8fHx8MTc3NTY0MzAyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #FFF9F0 0%, #FFE8CC 100%)'
    },
    ocean: {
      name: '海底世界',
      bg: 'https://images.unsplash.com/photo-1602101319087-18d00e6109c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhciUyMHNoYWxsb3clMjB0cm9waWNhbCUyMHVuZGVyd2F0ZXIlMjB0dXJxdW9pc2UlMjB3YXRlciUyMHN1bmxpZ2h0JTIwcmF5c3xlbnwxfHx8fDE3NzU2NDQyNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #43e8d8 0%, #1a9bbc 100%)'
    },
    arctic: {
      name: '北极冰川',
      bg: 'https://images.unsplash.com/photo-1759434188862-4603168cb112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmN0aWMlMjB0dW5kcmElMjBzbm93JTIwd2ludGVyJTIwbGFuZHNjYXBlJTIwYXVyb3JhJTIwZHJhbWF0aWMlMjBza3l8ZW58MXx8fHwxNzc1NjQ0MjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #5BB8D4 100%)'
    }
  };

  // 获取当前背景
  const getCurrentBackground = (): React.CSSProperties => {
    // 场景优先级最高
    if (currentScene) {
      const scene = scenes[currentScene];
      return {
        backgroundImage: scene.bg ? `url(${scene.bg})` : scene.gradient,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      };
    }
    // 没有场景时才应用主题模式
    if (themeMode === 'dark') {
      return { backgroundImage: 'linear-gradient(to bottom, #1a1a2e, #16213e)' };
    }
    // 默认白色背景
    return { backgroundColor: '#ffffff' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      {/* Toast提示 */}
      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />

      {/* iPhone 15 Pro container */}
      <div 
        className="w-full max-w-[393px] h-[852px] rounded-[3rem] shadow-2xl overflow-hidden relative"
        style={getCurrentBackground()}
      >
        {/* 背景遮罩层 - 让前景元素更清晰 */}
        <div className={`absolute inset-0 ${
          themeMode === 'dark'
            ? 'bg-black/40'
            : !currentScene
            ? ''
            : (['indoor', 'meeting', 'cooking'] as SceneType[]).includes(currentScene)
            ? 'bg-transparent'
            : 'bg-black/20'
        }`} />
        
        {/* 背景动画效果 */}
        {themeMode === 'light' && currentScene && <BackgroundAnimation scene={currentScene} />}
        
        {/* Stats rings - 左上角竖向排列 */}
        <div className="absolute top-24 left-4 z-10 flex flex-col gap-3">
          <CircularProgress value={stats.mood} label="心情" emoji="😊" color="purple" textColor={!currentScene ? 'black' : currentScene && (['indoor', 'meeting', 'cooking'] as SceneType[]).includes(currentScene) && themeMode === 'light' ? 'black' : 'white'} />
          <CircularProgress value={stats.clean} label="清洁" emoji="✨" color="blue" textColor={!currentScene ? 'black' : currentScene && (['indoor', 'meeting', 'cooking'] as SceneType[]).includes(currentScene) && themeMode === 'light' ? 'black' : 'white'} />
          <CircularProgress value={stats.full} label="饱腹" emoji="🍽️" color="green" textColor={!currentScene ? 'black' : currentScene && (['indoor', 'meeting', 'cooking'] as SceneType[]).includes(currentScene) && themeMode === 'light' ? 'black' : 'white'} />
        </div>

        {/* 体重显示 - 右上角 */}
        <motion.div 
          className="absolute top-32 right-4 z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-center">
            <div className="text-2xl mb-1">⚖️</div>
            <div className="text-xs text-gray-600 dark:text-gray-400">体重</div>
            <div className="text-sm font-bold text-gray-900 dark:text-white">{catWeights[selectedCat]}kg</div>
          </div>
        </motion.div>

        {/* 🎯 暂停按钮 - 在体重下方，间距拉大 */}
        <motion.div
          className="absolute top-[220px] right-4 z-[60]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setEventsPaused(!eventsPaused);
            }}
            className="w-12 h-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md hover:bg-white dark:hover:bg-gray-700 rounded-full flex flex-col items-center justify-center transition-all shadow-lg active:scale-95"
          >
            {eventsPaused ? (
              <Play className="w-4 h-4 text-gray-700 dark:text-gray-300" />
            ) : (
              <Pause className="w-4 h-4 text-gray-700 dark:text-gray-300" />
            )}
          </button>
          <div className="text-[9px] text-gray-600 dark:text-gray-400 text-center mt-1 whitespace-nowrap">
            {eventsPaused ? '事件暂停' : '事件运行'}
          </div>
        </motion.div>

        {/* 🎯 场景切换按钮 - 在暂停按钮下方，间距拉大 */}
        <motion.div
          className="absolute top-[308px] right-4 z-[60]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowSettings(true);
            }}
            className="w-12 h-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md hover:bg-white dark:hover:bg-gray-700 rounded-full flex flex-col items-center justify-center transition-all shadow-lg active:scale-95"
          >
            <Palette className="w-4 h-4 text-gray-700 dark:text-gray-300" />
          </button>
          <div className="text-[9px] text-gray-600 dark:text-gray-400 text-center mt-1 whitespace-nowrap">
            场景切换
          </div>
        </motion.div>

        {/* 主内容区域 */}
        <div className="h-full flex flex-col relative z-10">
          {/* Top bar */}
          <div className="relative pt-8 pb-4 px-6">
            {/* Cat name selector 和 Settings button */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1" />
              
              <div className="inline-flex bg-gray-200/50 dark:bg-gray-700/50 rounded-full p-1 backdrop-blur-sm">
                {(['菠萝包', '奶黄包'] as CatName[]).map((name) => (
                  <button
                    key={name}
                    onClick={() => setSelectedCat(name)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCat === name
                        ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              {/* Settings button - 移到右侧 */}
              <div className="flex-1 flex justify-end">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 rounded-full bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50 transition-colors backdrop-blur-sm"
                >
                  <Settings className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Cat character */}
          <div className="flex-1 flex items-center justify-center">
            <CatCharacter 
              state={catState} 
              name={selectedCat} 
              useRealImage={true}
              onInteract={() => handleAction('pet')}
              mood={stats.mood}
            />
          </div>
        </div>

        {/* Action buttons - 移到主内容区域外面！*/}
        <div className="absolute bottom-32 left-0 right-0 px-6 space-y-2 z-20">
          {/* First row */}
          <div className="flex justify-center gap-3">
            <div className="flex flex-col items-center gap-2">
              <AnimatePresence>
                {showBowlClean && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0, opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ActionButton 
                      icon={<WashBowlIcon />} 
                      onClick={() => handleAction('bowl-clean')}
                      label="洗碗"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <ActionButton 
                icon={<WaterIcon />} 
                onClick={() => handleAction('water')}
                label="加水"
              />
            </div>
            
            <ActionButton 
              icon={<FoodBowlIcon />} 
              onClick={() => handleAction('food')}
              label="加粮"
            />
            
            <ActionButton 
              icon={<ShovelIcon />} 
              onClick={() => handleAction('clean-litter')}
              label="铲屎"
            />

            <ActionButton 
              icon={<TreatIcon />} 
              onClick={() => handleAction('treat')}
              label="冻干"
            />
          </div>

          {/* Second row */}
          <div className="flex justify-center gap-3">
            <ActionButton 
              icon={<HandIcon />} 
              onClick={() => handleAction('pet')}
              label="抚摸"
            />
            <ActionButton 
              icon={<BallIcon />} 
              onClick={() => handleAction('play')}
              label="玩耍"
            />
            <ActionButton 
              icon={<BathIcon />} 
              onClick={() => handleAction('bath')}
              label="洗澡"
            />
          </div>
        </div>

        {/* Settings overlay */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowSettings(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-sm max-h-[600px] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">设置</h2>
                
                {/* 主题切换 */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">主题模式</h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setThemeMode('light')}
                      className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                        themeMode === 'light'
                          ? 'bg-yellow-100 text-yellow-900 ring-2 ring-yellow-400'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <Sun className="w-5 h-5" />
                      <span className="font-medium">白天</span>
                    </button>
                    <button
                      onClick={() => setThemeMode('dark')}
                      className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                        themeMode === 'dark'
                          ? 'bg-indigo-100 text-indigo-900 ring-2 ring-indigo-400'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <Moon className="w-5 h-5" />
                      <span className="font-medium">黑夜</span>
                    </button>
                  </div>
                </div>

                {/* 场景切换 */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">场景切换</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {(Object.keys(scenes) as SceneType[]).map((sceneKey) => (
                      <div key={sceneKey} className="flex flex-col items-center gap-1.5">
                        <motion.button
                          onClick={() => setCurrentScene(sceneKey)}
                          className={`relative w-16 h-16 rounded-full overflow-hidden transition-all flex-shrink-0 ${
                            currentScene === sceneKey
                              ? 'ring-4 ring-blue-400 scale-105'
                              : 'ring-2 ring-gray-200 dark:ring-gray-600 hover:ring-blue-300'
                          }`}
                          style={{ background: scenes[sceneKey].gradient }}
                          whileHover={{ scale: currentScene === sceneKey ? 1.05 : 1.08 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {/* 背景图预览 */}
                          {scenes[sceneKey].bg && (
                            <div
                              className="absolute inset-0"
                              style={{
                                backgroundImage: `url(${scenes[sceneKey].bg})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                opacity: 0.72,
                              }}
                            />
                          )}

                          {/* 渐变遮罩 */}
                          <div
                            className="absolute inset-0"
                            style={{
                              background: scenes[sceneKey].gradient,
                              opacity: scenes[sceneKey].bg ? 0.38 : 0.82,
                            }}
                          />

                          {/* 选中指示器 */}
                          {currentScene === sceneKey && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute top-1 right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center"
                            >
                              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          )}
                        </motion.button>

                        {/* 场景名称 */}
                        <span className={`text-[11px] text-center leading-tight ${currentScene === sceneKey ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>
                          {scenes[sceneKey].name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 关闭按钮 */}
                <button
                  onClick={() => setShowSettings(false)}
                  className="mt-6 w-full py-3 px-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  完成
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🎯 成就弹窗 - 达到50kg */}
        <AnimatePresence>
          {showAchievement && (
            <motion.div
              initial={{ scale: 0, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: -50 }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-[100] bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 rounded-3xl p-8 shadow-2xl"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-6xl mb-4 text-center"
              >
                {achievementText.icon}
              </motion.div>
              <div className="text-center text-white">
                <h2 className="text-2xl font-bold mb-2">{achievementText.title}</h2>
                <p className="text-lg font-semibold">{achievementText.desc}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🎯 水流效果 - 洗澡时触发 */}
        <AnimatePresence>
          {showWaterEffect && (
            <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 bg-gradient-to-b from-blue-400/80 to-blue-300/40 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    height: `${30 + Math.random() * 50}px`,
                  }}
                  initial={{ y: -100, opacity: 0 }}
                  animate={{
                    y: [0, 900],
                    opacity: [0, 0.8, 0.6, 0],
                  }}
                  transition={{
                    duration: 1.5 + Math.random() * 0.5,
                    delay: i * 0.05,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* 🎯 事件弹窗 */}
        <AnimatePresence>
          {showEvent && currentEvent && (
            <EventModal
              event={currentEvent}
              onChoose={handleEventChoice}
              onClose={() => {
                setShowEvent(false);
                setCurrentEvent(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* 🎯 属性变化提示 */}
        <StatsChangeToast
          show={showStatsChange}
          changes={currentStatsChange}
          onClose={() => setShowStatsChange(false)}
        />

        {/* 🎯 亲密度警告 */}
        <AnimatePresence>
          {showIntimacyWarning && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-32 left-1/2 -translate-x-1/2 z-50 bg-red-500/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-2xl"
            >
              <div className="text-center">
                <div className="text-2xl mb-1">⚠️</div>
                <div className="text-sm font-bold">警告</div>
                <div className="text-xs mt-1">亲密度继续降低会发生不可挽回的后果！</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🎯 初次进入提示 */}
        <AnimatePresence>
          {firstTimeHint && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              onClick={() => {
                setFirstTimeHint(false);
                // 🎯 关闭引导后启动事件计时器
                setEventTimerStarted(true);
              }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-[90] bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl px-8 py-6 shadow-2xl cursor-pointer"
            >
              <div className="text-center">
                <div className="text-5xl mb-3">🐱</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  你获得了一只菠萝包～
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  请选择喜欢的场景～
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  点击任意处开始
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}