# Match and Say - 儿童英语学习游戏平台

## 项目概述

Match and Say 是一个基于 Web 的儿童英语学习平台，通过经典的配对游戏（单词与图片匹配）帮助孩子学习英语单词。学习内容来自 Little Fox 的各个系列故事。

### 核心特点
- 🎮 游戏化学习体验
- 📚 结构化的学习内容组织（系列 -> 故事 -> 题目）
- 🔊 实时文本转语音（TTS）标准发音
- ⭐ 即时反馈和评分系统
- 👶 适合儿童的友好界面

## 技术栈

### 前端核心
- **React 18.3+** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具和开发服务器
- **React Router v6** - 路由管理

### UI 和样式
- **Tailwind CSS** - 样式框架
- **shadcn/ui** - 高质量 React 组件库
- **Framer Motion** - 动画效果
- **Lucide React** - 图标库

### 状态管理
- **Redux Toolkit** - 状态管理（包含 RTK Query 可选用于 API 调用）
- **React Redux** - React 绑定

### 后端和数据
- **Firebase** (推荐方案)
  - Firestore - NoSQL 数据库
  - Storage - 图片和音频存储
  - Hosting - 部署托管
- **或 Supabase** (备选方案)
  - PostgreSQL 数据库
  - 文件存储
  - 实时订阅

### 音频处理（文本转语音 TTS）
- **Web Speech API (SpeechSynthesis)** - 浏览器原生 TTS（推荐，免费）
- **Google Cloud Text-to-Speech** - 云端 TTS（可选升级）
- **Amazon Polly** - 云端 TTS（可选升级）

### 开发工具
- **ESLint + Prettier** - 代码规范
- **Husky** - Git hooks

## 数据模型设计

### 1. Series（系列）
```typescript
interface Series {
  id: string;
  name: string;              // 如 "Bird and Kip"
  order: number;             // 排序序号
  createdAt: Date;
  updatedAt: Date;
}
```

### 2. Story（故事）
```typescript
interface Story {
  id: string;
  seriesId: string;          // 所属系列 ID
  title: string;             // 故事标题，如 "A new neighbour"
  order: number;             // 在系列中的排序
  createdAt: Date;
  updatedAt: Date;
}
```

### 3. MatchGame（配对游戏）
```typescript
interface MatchGame {
  id: string;
  storyId: string;           // 所属故事 ID
  title: string;             // 游戏标题
  steps: MatchStep[];        // 游戏步骤数组
  totalScore: number;        // 总分
  createdAt: Date;
  updatedAt: Date;
}
```

### 4. MatchStep（游戏步骤）
```typescript
interface MatchStep {
  id: string;
  stepNumber: number;        // 步骤序号（1, 2, 3...）用于分页
  words: WordItem[];         // 单词列表（通常3个）
  scorePerMatch: number;     // 每次正确匹配的分数
}

interface WordItem {
  id: string;
  word: string;              // 英语单词
  imageUrl: string;          // 对应图片 URL
  translation?: string;      // 中文翻译（可选）
}
```

> **音频说明**: 不需要存储音频文件。单词发音通过 TTS API 实时生成，输入单词文本即可获得标准英语发音。

> **注意**: 多步骤设计纯粹是为了分页展示，当一个故事需要学习的单词较多时（超过3个），可以分成多步进行。每步独立完成，无需记录进度。

## 页面结构和路由

### 路由设计
```
/                          - 首页（系列列表）
/series/:seriesId          - 系列详情（故事列表）
/story/:storyId            - 故事详情（游戏列表）
/game/:gameId              - 游戏界面
/game/:gameId/step/:stepId - 具体游戏步骤
/admin                     - 管理后台入口
/admin/series              - 系列管理
/admin/series/:id          - 编辑系列
/admin/story/:id           - 编辑故事
/admin/game/:id            - 编辑游戏
```

### 核心页面组件

#### 1. HomePage (/)
- 展示所有系列的列表
- 每个系列只显示名称（如 "Bird and Kip"）
- 点击进入系列详情

#### 2. SeriesDetailPage (/series/:seriesId)
- 显示系列名称
- 展示该系列下的所有故事（简洁列表）
- 故事列表只显示标题（如 "A new neighbour"）

#### 3. StoryDetailPage (/story/:storyId)
- 显示故事标题
- 列出该故事下的所有游戏
- 点击开始游戏

#### 4. GamePlayPage (/game/:gameId)
- 核心游戏界面
- 显示当前步骤进度（步骤 1/5）
- 单词选择区域（通常 3 个单词）
- 图片选择区域（对应 3 张图片）
- 得分显示
- 音频播放（点击单词时自动播放）
- 上一步/下一步按钮（分页导航）
- 完成后显示总分和鼓励信息

#### 5. AdminDashboard (/admin/*)
- 系列 CRUD 界面
- 故事 CRUD 界面
- 游戏和步骤编辑器
- 图片上传功能（单词配图）
- **网络导入功能**（可选）
  - 从 Little Fox 网站快速导入系列和故事信息
  - 可使用爬虫或 API（如果可用）批量导入数据

> **注意**: 不需要音频上传功能，单词发音由 TTS API 自动生成。

## 核心功能实现要点

### 1. 游戏逻辑 (GameEngine)

```typescript
class GameEngine {
  // 检查选择是否正确
  checkMatch(wordId: string, imageUrl: string): boolean
  
  // 计算得分
  calculateScore(isCorrect: boolean, attempts: number): number
  
  // 播放单词发音（使用 TTS）
  speakWord(word: string): Promise<void>
  
  // 进入下一步（分页）
  nextStep(): void
  
  // 返回上一步
  prevStep(): void
  
  // 游戏完成
  completeGame(): GameResult
}
```

### 2. 网络导入功能（可选实现）

由于系列和故事概念非常轻量级（只是文字标识），可以考虑添加快速导入功能：

```typescript
interface ImportService {
  // 从网页抓取系列列表
  fetchSeriesFromWeb(): Promise<Series[]>
  
  // 从网页抓取某个系列下的故事列表
  fetchStoriesFromWeb(seriesName: string): Promise<Story[]>
  
  // 批量导入
  batchImport(series: Series[], stories: Story[]): Promise<void>
}

// 实现方式建议：
// 1. 如果 Little Fox 有公开 API，直接调用
// 2. 否则可以手动输入或使用简单的网页解析
// 3. 或者提供 CSV/JSON 导入功能
```

管理界面可以添加"快速导入"按钮：
- 输入 Little Fox 系列名称
- 自动抓取或手动填写故事列表
- 一键批量创建系列和故事记录

### 3. 文本转语音（TTS）管理

#### Web Speech API

```typescript
// 使用浏览器原生 SpeechSynthesis API
class TextToSpeechManager {
  private synth: SpeechSynthesis
  private voices: SpeechSynthesisVoice[]
  private selectedVoice: SpeechSynthesisVoice | null = null
  
  constructor() {
    this.synth = window.speechSynthesis
    this.voices = []
    this.loadVoices()
  }
  
  // 加载可用语音
  private loadVoices(): void {
    this.voices = this.synth.getVoices()
    
    // 选择英语语音（优先美式英语）
    this.selectedVoice = this.voices.find(
      voice => voice.lang === 'en-US'
    ) || this.voices.find(
      voice => voice.lang.startsWith('en')
    ) || this.voices[0]
    
    // 某些浏览器需要等待 voiceschanged 事件
    if (this.voices.length === 0) {
      this.synth.addEventListener('voiceschanged', () => {
        this.voices = this.synth.getVoices()
        this.selectedVoice = this.voices.find(v => v.lang === 'en-US')
      })
    }
  }
  
  // 播放单词发音
  speak(word: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // 停止当前播放
      this.synth.cancel()
      
      const utterance = new SpeechSynthesisUtterance(word)
      utterance.voice = this.selectedVoice
      utterance.lang = 'en-US'
      utterance.rate = 0.9      // 语速（0.1-10，默认1）
      utterance.pitch = 1       // 音调（0-2，默认1）
      utterance.volume = 1      // 音量（0-1，默认1）
      
      utterance.onend = () => resolve()
      utterance.onerror = (error) => reject(error)
      
      this.synth.speak(utterance)
    })
  }
  
  // 停止播放
  stop(): void {
    this.synth.cancel()
  }
  
  // 检查浏览器支持
  static isSupported(): boolean {
    return 'speechSynthesis' in window
  }
}

// 使用示例
const tts = new TextToSpeechManager()
await tts.speak('hello')  // 播放 "hello" 的发音
```

### 4. 状态管理结构 (Redux Toolkit)

```typescript
// gameSlice.ts
interface GameState {
  currentGame: MatchGame | null
  currentStepIndex: number    // 当前步骤索引（用于分页）
  score: number
  selectedWord: string | null
  selectedImage: string | null
  isChecking: boolean
  matchedPairs: Set<string>   // 已匹配成功的单词 ID
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setCurrentGame: (state, action: PayloadAction<MatchGame>) => {
      state.currentGame = action.payload
      state.currentStepIndex = 0
      state.score = 0
      state.matchedPairs = new Set()
    },
    selectWord: (state, action: PayloadAction<string>) => {
      state.selectedWord = action.payload
    },
    selectImage: (state, action: PayloadAction<string>) => {
      state.selectedImage = action.payload
    },
    checkMatch: (state) => {
      // 匹配逻辑
    },
    nextStep: (state) => {
      state.currentStepIndex += 1
      state.selectedWord = null
      state.selectedImage = null
      state.matchedPairs = new Set()
    },
    prevStep: (state) => {
      state.currentStepIndex -= 1
      state.selectedWord = null
      state.selectedImage = null
      state.matchedPairs = new Set()
    },
    resetGame: (state) => {
      return initialState
    }
  }
})

// adminSlice.ts
interface AdminState {
  series: Series[]
  stories: Story[]
  games: MatchGame[]
  currentEditingItem: any | null
  isLoading: boolean
  error: string | null
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    // CRUD Actions
    setSeries: (state, action: PayloadAction<Series[]>) => {
      state.series = action.payload
    },
    addSeries: (state, action: PayloadAction<Series>) => {
      state.series.push(action.payload)
    },
    updateSeries: (state, action: PayloadAction<Series>) => {
      const index = state.series.findIndex(s => s.id === action.payload.id)
      if (index !== -1) state.series[index] = action.payload
    },
    deleteSeries: (state, action: PayloadAction<string>) => {
      state.series = state.series.filter(s => s.id !== action.payload)
    },
    // ... similar for Story and Game
  }
})

// store.ts
export const store = configureStore({
  reducer: {
    game: gameReducer,
    admin: adminReducer,
    tts: ttsReducer
  }
})
```

### 5. 关键 React 组件

#### GameBoard 组件
```typescript
// 游戏主界面
- WordSelector: 单词选择区域
- ImageGrid: 图片网格
- ScoreDisplay: 分数显示
- ProgressBar: 进度条
- FeedbackMessage: 反馈消息（正确/错误）
```

#### AdminEditor 组件
```typescript
// 管理界面
- SeriesForm: 系列表单
- StoryForm: 故事表单
- GameStepEditor: 游戏步骤编辑器
- ImageUploader: 图片上传（单词配图）
- DragDropList: 拖拽排序列表
```

## UI/UX 设计要点

### 儿童友好设计
- ✅ 大按钮和点击区域
- ✅ 鲜艳明快的色彩
- ✅ 清晰的视觉反馈
- ✅ 简单的操作流程
- ✅ 有趣的动画效果
- ✅ 奖励和鼓励机制

### 反馈机制
- 选择时的高亮效果
- 正确时的成功动画（如星星、✓）
- 错误时的友好提示（避免负面情绪）
- 完成游戏的庆祝动画

### 响应式设计
- 支持平板和桌面设备
- 图片自适应布局
- 触摸友好的交互

## 开发计划

### Phase 1: 基础架构（Week 1）
- [ ] 项目初始化（Vite + React + TypeScript）
- [ ] 配置 Tailwind CSS 和 shadcn/ui
- [ ] 设置路由结构
- [ ] 配置 Firebase/Supabase
- [ ] 创建基础数据模型

### Phase 2: 管理后台（Week 2）
- [ ] 系列 CRUD 功能
- [ ] 故事 CRUD 功能
- [ ] 游戏和步骤编辑器
- [ ] 图片上传功能（单词配图）
- [ ] （可选）Little Fox 数据快速导入工具

### Phase 3: 核心游戏功能（Week 3）
- [ ] 游戏引擎逻辑
- [ ] TTS 文本转语音集成
- [ ] 单词和图片选择交互
- [ ] 匹配检查和评分
- [ ] 分页导航（上一步/下一步）

### Phase 4: 前端展示页面（Week 4）
- [ ] 首页系列列表
- [ ] 系列详情页
- [ ] 故事详情页
- [ ] 游戏界面 UI
- [ ] 动画和过渡效果

### Phase 5: 优化和部署（Week 5）
- [ ] 性能优化（图片懒加载、TTS 响应优化）
- [ ] 响应式适配
- [ ] 错误处理（TTS 降级方案）
- [ ] 用户体验优化
- [ ] Bug 修复和调试

## 文件结构

```
match-and-say/
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── GameBoard.tsx
│   │   │   ├── WordSelector.tsx
│   │   │   ├── ImageGrid.tsx
│   │   │   └── ScoreDisplay.tsx
│   │   ├── admin/
│   │   │   ├── SeriesForm.tsx
│   │   │   ├── StoryForm.tsx
│   │   │   ├── GameEditor.tsx
│   │   │   └── ImageUploader.tsx    // 仅图片上传
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   └── ui/
│   │       └── (shadcn components)
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── SeriesDetailPage.tsx
│   │   ├── StoryDetailPage.tsx
│   │   ├── GamePlayPage.tsx
│   │   └── admin/
│   │       ├── Dashboard.tsx
│   │       ├── SeriesManagement.tsx
│   │       └── GameManagement.tsx
│   ├── store/
│   │   ├── index.ts              // Redux store 配置
│   │   ├── slices/
│   │   │   ├── gameSlice.ts
│   │   │   ├── adminSlice.ts
│   │   │   └── ttsSlice.ts         // TTS 状态管理
│   │   └── thunks/               // 异步操作
│   │       ├── gameThunks.ts
│   │       └── adminThunks.ts
│   ├── services/
│   │   ├── firebase.ts
│   │   ├── seriesService.ts
│   │   ├── storyService.ts
│   │   ├── gameService.ts
│   │   └── ttsService.ts           // TTS 文本转语音服务
│   ├── hooks/
│   │   ├── useGame.ts
│   │   ├── useTTS.ts               // TTS 相关 hook
│   │   └── useAdmin.ts
│   ├── utils/
│   │   ├── gameEngine.ts
│   │   ├── ttsManager.ts           // TTS 管理器
│   │   └── helpers.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── images/                      // 单词配图
├── firebase.json
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 关键技术实现细节

### 1. TTS 发音优化

```typescript
// 初始化 TTS 管理器
useEffect(() => {
  const ttsManager = new TextToSpeechManager()
  
  // 检查浏览器支持
  if (!TextToSpeechManager.isSupported()) {
    console.warn('TTS not supported, consider fallback')
  }
}, [])

// 当用户点击单词时播放发音
const handleWordClick = async (word: string) => {
  try {
    await ttsManager.speak(word)
  } catch (error) {
    console.error('TTS failed:', error)
  }
}
```

### 2. 图片懒加载

```typescript
// 使用 Intersection Observer API
<img 
  src={word.imageUrl} 
  loading="lazy"
  alt={word.word}
/>
```

### 3. 动画效果

```typescript
// 使用 Framer Motion
<motion.div
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  exit={{ scale: 0.8, opacity: 0 }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  {/* 游戏元素 */}
</motion.div>
```

### 4. 数据管理

```typescript
// 使用 Redux Thunk 进行异步数据获取
// gameThunks.ts
export const fetchGame = createAsyncThunk(
  'game/fetchGame',
  async (gameId: string) => {
    const game = await gameService.getGame(gameId)
    return game
  }
)

// 可以在 Firebase 层面实现简单的缓存
// 或使用 localStorage 缓存静态数据（系列、故事列表）
const CACHE_KEY = 'match-and-say-cache'
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function getCachedData(key: string) {
  const cached = localStorage.getItem(`${CACHE_KEY}-${key}`)
  if (cached) {
    const { data, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp < CACHE_DURATION) {
      return data
    }
  }
  return null
}
```

## 环境变量配置

```env
# .env.example

# Firebase 配置
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

```

## 部署建议

### Firebase Hosting
```bash
npm run build
firebase deploy
```

### Vercel
```bash
vercel --prod
```

## 可扩展功能（未来版本）

- [ ] 用户账号系统
- [ ] 成就徽章系统
- [ ] 游戏记录
- [ ] 家长报告功能
- [ ] Little Fox 数据自动同步/导入工具

## 开发命令

```bash
# 安装依赖
npm install

# 开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
```

---

**开发者**: David Chan
**最后更新**: 2025-11-12
**文档版本**: 0.1