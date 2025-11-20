# 流念 (Whisper)

一个专注于记录思维过程的iOS应用，让你的每一个想法都有迹可循。

## 产品简介

流念不是传统的笔记应用，而是一个记录思维演变过程的工具。它帮助你捕捉从想法萌芽到最终决策的整个心路历程，让思维流动的轨迹清晰可见。

## 核心功能

### 首页 - 想法卡片流
- 📝 以卡片形式展示所有想法
- 🕐 每张卡片显示最初想法和最近2条更新
- 🔢 实时显示想法演变的数量
- 🔄 支持按创建时间或更新时间排序
- ✏️ 长按卡片可编辑或删除

### 详情页 - 完整思维轨迹
- 📖 完整展示想法的演变过程
- ⏱️ 按时间顺序呈现所有想法
- ➕ 随时添加新的想法
- ✏️ 长按可编辑或删除单条想法

### 便捷输入
- ⚡ 底部快速输入框
- 📱 半屏输入面板
- 💬 支持多行文本输入

## 技术栈

- **前端框架**: React Native + Expo
- **状态管理**: Zustand
- **数据存储**: SQLite (expo-sqlite)
- **导航**: React Navigation
- **开发环境**: Windows + Expo Go

## 开发环境搭建

### 前置要求
- Node.js 18+
- npm 或 yarn
- Expo Go App（手机端）

### 安装步骤

1. 克隆项目
```bash
git clone <repository-url>
cd whisper
```

2. 安装依赖
```bash
npm install
```

3. 启动开发服务器
```bash
npx expo start
```

4. 使用Expo Go扫描二维码
   - 在手机上打开Expo Go应用
   - 扫描终端显示的二维码
   - 等待应用加载完成

## 项目结构

```
whisper/
├── src/
│   ├── components/          # UI组件
│   │   ├── IdeaCard.js     # 想法卡片组件
│   │   ├── ThoughtItem.js  # 想法条目组件
│   │   ├── InputPanel.js   # 输入面板组件
│   │   └── ActionSheet.js  # 操作面板组件
│   ├── screens/            # 页面
│   │   ├── HomeScreen.js   # 首页
│   │   └── DetailScreen.js # 详情页
│   ├── services/           # 数据服务
│   │   └── database.js     # 数据库操作
│   ├── utils/              # 工具函数
│   │   └── timeUtils.js    # 时间处理
│   └── store/              # 状态管理
│       └── ideaStore.js    # 想法状态管理
├── assets/                 # 静态资源
├── App.js                  # 应用入口
├── app.json               # Expo配置
└── package.json           # 项目依赖
```

## 数据模型

### 想法卡片 (IdeaCard)
- `id`: 唯一标识
- `title`: 标题
- `initial_thought`: 最初想法
- `initial_thought_time`: 最初想法时间
- `created_at`: 创建时间
- `updated_at`: 更新时间

### 想法 (Thought)
- `id`: 唯一标识
- `card_id`: 所属卡片ID
- `content`: 内容
- `created_at`: 创建时间

## 开发命令

```bash
# 启动开发服务器
npm start

# 清除缓存并启动
npm start -- --clear

# 运行iOS（需要Mac）
npm run ios

# 运行Android
npm run android

# 运行Web版本
npm run web
```

## 后续计划

- [ ] 云端数据同步
- [ ] 用户账户系统
- [ ] 想法标签分类
- [ ] 搜索功能
- [ ] 数据导出
- [ ] 深色模式
- [ ] 想法可视化（思维导图）

## 版本历史

### v1.0.0 (MVP)
- ✅ 基础想法卡片功能
- ✅ 想法创建、编辑、删除
- ✅ 想法详情页
- ✅ 本地数据存储
- ✅ 排序和筛选

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎联系开发团队。

