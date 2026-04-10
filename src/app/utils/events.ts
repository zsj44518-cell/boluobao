// 🎯 事件系统定义

export interface HiddenStats {
  intimacy: number;      // 亲密度
  intelligence: number;  // 智力
  wildness: number;      // 野性
  dependency: number;    // 依赖度
  curiosity: number;     // 好奇心
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  options: {
    text: string;
    effects: Partial<HiddenStats> & { weight?: number };
  }[];
  sceneRequired?: 'space' | 'indoor' | 'meeting' | 'cooking' | 'ocean' | 'arctic'; // 特定场景才触发
  conditionCheck?: (stats: HiddenStats) => boolean; // 特殊条件
}

// 🎯 事件库
export const gameEvents: GameEvent[] = [
  // 事件1：打碎花瓶
  {
    id: 'break-vase',
    title: '😼 随机事件',
    description: `菠萝包跳到桌子上不小心把花瓶打碎了`,
    options: [
      {
        text: '大声呵斥',
        effects: { intimacy: -15, wildness: -10, dependency: 5 }
      },
      {
        text: '抱起来大力揉搓',
        effects: { intimacy: 10, wildness: -5, dependency: 10 }
      },
      {
        text: '默默打扫碎片',
        effects: { intimacy: 5, intelligence: 10, wildness: 5 }
      }
    ]
  },

  // 事件2：半夜跑酷
  {
    id: 'midnight-run',
    title: '😼 随机事件',
    description: `凌晨3点，菠萝包在家里疯狂跑酷，在卧室门口喵喵大叫`,
    options: [
      {
        text: '冲出房间揍一顿',
        effects: { intimacy: -10, wildness: -15 }
      },
      {
        text: '假装睡着（睡不着也要睡）',
        effects: { wildness: 10, intelligence: 5 }
      },
      {
        text: '起来陪它玩',
        effects: { intimacy: 20, dependency: 15 }
      }
    ]
  },

  // 事件3：偷吃你的零食
  {
    id: 'steal-snack',
    title: '😼 随机事件',
    description: `你发现菠萝包把你的薯条袋咬开了，正在偷吃`,
    options: [
      {
        text: '没收零食并大叫😱',
        effects: { intimacy: -5, intelligence: 10 }
      },
      {
        text: '给她开罐罐',
        effects: { intimacy: 15, dependency: 10, weight: 0.3 }
      },
      {
        text: '拍照发朋友圈',
        effects: { curiosity: 10, intelligence: 5 }
      }
    ]
  },

  // 事件4：主动蹭你
  {
    id: 'snuggle',
    title: '😼 随机事件',
    description: `你在沙发上刷手机，菠萝包跳上来主动蹭你的脸`,
    options: [
      {
        text: '推开继续玩手机',
        effects: { intimacy: -20, dependency: -10 }
      },
      {
        text: '放下手机抚摸它',
        effects: { intimacy: 15, dependency: 5 }
      },
      {
        text: '抱起来狂吸猫',
        effects: { intimacy: 25, dependency: 15 }
      }
    ]
  },

  // 事件5：送礼物
  {
    id: 'gift',
    title: '😼 随机事件',
    description: `菠萝包叼着一只广东双马尾放在你门口（礼物！）`,
    options: [
      {
        text: '尖叫跑开',
        effects: { intimacy: -15, intelligence: 5 }
      },
      {
        text: '把猫和双马尾一起打包扔出去',
        effects: { intimacy: -20, intelligence: 10 }
      },
      {
        text: '假装很喜欢',
        effects: { intimacy: 10, intelligence: 15 }
      }
    ]
  },

  // 事件6：生病了
  {
    id: 'sick',
    title: '😼 随机事件',
    description: `菠萝包今天没什么精神，不吃不喝`,
    options: [
      {
        text: '立刻带去医院',
        effects: { intimacy: 25, dependency: 20 }
      },
      {
        text: '先观察一天',
        effects: { intelligence: 10 }
      },
      {
        text: '喂它吃药',
        effects: { intimacy: -10 }
      }
    ]
  },

  // 事件7：观察星星（宇宙场景专属）
  {
    id: 'watch-stars',
    title: '😼 随机事件',
    description: `菠萝包痴迷地盯着窗外的星空，一动不动`,
    sceneRequired: 'space',
    options: [
      {
        text: '打断它',
        effects: { curiosity: -10 }
      },
      {
        text: '陪它一起看',
        effects: { intimacy: 15, curiosity: 15 }
      },
      {
        text: '给它讲宇宙知识',
        effects: { intelligence: 25, curiosity: 20 }
      }
    ]
  },

  // 事件8：旁听视频会议（会议场景专属）
  {
    id: 'video-meeting',
    title: '😼 随机事件',
    description: `菠萝包跳上桌子，出现在你的视频会议背景里`,
    sceneRequired: 'meeting',
    options: [
      {
        text: '赶紧抱走',
        effects: { intimacy: -5 }
      },
      {
        text: '让它入镜',
        effects: { curiosity: 10, intelligence: 10 }
      },
      {
        text: '介绍它是你的同事',
        effects: { intelligence: 20 }
      }
    ]
  },

  // 事件9：偷看做饭（厨房场景专属）
  {
    id: 'watch-cooking',
    title: '😼 随机事件',
    description: `你在做饭，菠萝包蹲在厨房门口认真观察`,
    sceneRequired: 'cooking',
    options: [
      {
        text: '赶它出去',
        effects: { intimacy: -10, curiosity: -10 }
      },
      {
        text: '让它看着',
        effects: { intelligence: 15, curiosity: 15 }
      },
      {
        text: '让它帮忙搅拌',
        effects: { intelligence: 20 }
      }
    ]
  },

  // 事件10：隔着玻璃抓鱼（海底场景专属）
  {
    id: 'catch-fish',
    title: '😼 随机事件',
    description: `菠萝包疯狂拍打屏幕上的虚拟海洋`,
    sceneRequired: 'ocean',
    options: [
      {
        text: '换个场景',
        effects: {}
      },
      {
        text: '让它继续',
        effects: { wildness: 15, curiosity: 10 }
      },
      {
        text: '给它真的鱼吃',
        effects: { intimacy: 15, wildness: 20 }
      }
    ]
  }
];

// 🎯 根据场景和条件筛选可用事件
export function getAvailableEvents(
  scene: 'space' | 'indoor' | 'meeting' | 'cooking' | 'ocean' | 'arctic' | null,
  stats: HiddenStats
): GameEvent[] {
  return gameEvents.filter(event => {
    // 检查场景要求
    if (event.sceneRequired && event.sceneRequired !== scene) {
      return false;
    }
    
    // 检查条件
    if (event.conditionCheck && !event.conditionCheck(stats)) {
      return false;
    }
    
    return true;
  });
}

// 🎯 随机选择一个事件
export function getRandomEvent(
  scene: 'space' | 'indoor' | 'meeting' | 'cooking' | 'ocean' | 'arctic' | null,
  stats: HiddenStats
): GameEvent | null {
  const availableEvents = getAvailableEvents(scene, stats);
  
  if (availableEvents.length === 0) {
    return null;
  }
  
  const randomIndex = Math.floor(Math.random() * availableEvents.length);
  return availableEvents[randomIndex];
}
