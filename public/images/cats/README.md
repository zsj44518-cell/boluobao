# 猫咪图片素材说明

这个文件夹用于存放菠萝包和奶黄包的真实猫咪图片。

## 文件夹结构

```
/public/images/cats/
├── boluobao/           # 菠萝包的图片
│   ├── normal1.png     # 正常状态（待机1）
│   ├── normal2.png     # 正常状态（待机2）
│   ├── drinking.png    # 喝水/抚摸（有爱心）
│   ├── eating.png      # 吃冻干（超多爱心+星星）
│   ├── bored1.png      # 无聊（loading圈）变体1
│   ├── bored2.png      # 无聊（loading圈）变体2
│   ├── dirty.png       # 觉得脏（灰尘云）
│   ├── playing1.png    # 玩耍（侧边爱心）变体1
│   ├── playing2.png    # 玩耍（侧边爱心）变体2
│   ├── cleaning.png    # 铲屎后（爱心+闪光）
│   ├── sleeping1.png   # 睡觉变体1
│   ├── sleeping2.png   # 睡觉变体2
│   ├── angry.png       # 生气（骂骂咧咧）
│   ├── gift1.png       # 心情100%惊喜彩蛋1（穿衣服）
│   ├── gift2.png       # 心情100%惊喜彩蛋2（穿衣服）
│   └── gift3.png       # 心情100%惊喜彩蛋3（穿衣服）
│
└── naihuangbao/        # 奶黄包的图片
    ├── normal1.png     # 正常状态（待机1）
    ├── normal2.png     # 正常状态（待机2）
    ├── drinking.png    # 喝水/抚摸
    ├── eating.png      # 吃冻干
    ├── bored1.png      # 无聊变体1
    ├── bored2.png      # 无聊变体2
    ├── dirty.png       # 觉得脏
    ├── playing1.png    # 玩耍变体1
    ├── playing2.png    # 玩耍变体2
    ├── cleaning.png    # 铲屎后
    ├── sleeping1.png   # 睡觉变体1
    ├── sleeping2.png   # 睡觉变体2
    ├── angry.png       # 生气
    ├── gift1.png       # 心情100%惊喜彩蛋1
    ├── gift2.png       # 心情100%惊喜彩蛋2
    └── gift3.png       # 心情100%惊喜彩蛋3
```

## 图片要求

- **格式**: PNG（支持透明背景）
- **尺寸建议**: 800x800px 左右（方形）
- **背景**: 建议使用透明背景
- **风格**: 干净、极简、可爱，符合 Apple 设计语言

## 特殊说明

### 随机显示逻辑

以下状态会**随机**显示多张图片之一：

1. **normal** (待机): 随机显示 `normal1.png` 或 `normal2.png`
2. **playing** (玩耍): 随机显示 `playing1.png` 或 `playing2.png`
3. **sleeping** (睡觉): 随机显示 `sleeping1.png` 或 `sleeping2.png`
4. **bored** (无聊): 随机显示 `bored1.png` 或 `bored2.png`

### 心情值100%惊喜彩蛋

当猫咪心情值达到 **100%** 时，在 normal 状态下会随机显示穿衣服的惊喜图片：
- `gift1.png`
- `gift2.png`
- `gift3.png`

## 降级处理

如果某个状态的图片文件不存在，系统会自动**降级**显示 CSS 绘制的卡通猫咪，不会影响功能使用。