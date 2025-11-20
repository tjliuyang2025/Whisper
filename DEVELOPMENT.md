# 开发文档

## 项目架构

### 技术选型

- **React Native**: 跨平台移动应用框架
- **Expo**: 开发工具链和运行时
- **Zustand**: 轻量级状态管理
- **SQLite**: 本地数据库
- **React Navigation**: 导航管理

### 目录结构

```
whisper/
├── src/
│   ├── components/          # 可复用UI组件
│   │   ├── IdeaCard.js     # 首页想法卡片
│   │   ├── ThoughtItem.js  # 详情页想法条目
│   │   ├── InputPanel.js   # 输入面板（模态框）
│   │   ├── ActionSheet.js  # 操作面板（编辑/删除）
│   │   └── EmptyState.js   # 空状态组件
│   ├── screens/            # 页面组件
│   │   ├── HomeScreen.js   # 首页
│   │   └── DetailScreen.js # 详情页
│   ├── services/           # 业务逻辑服务
│   │   └── database.js     # 数据库CRUD操作
│   ├── utils/              # 工具函数
│   │   └── timeUtils.js    # 时间格式化
│   └── store/              # 状态管理
│       └── ideaStore.js    # 想法数据状态
├── assets/                 # 静态资源
├── App.js                  # 应用入口
├── app.json               # Expo配置
└── package.json           # 依赖管理
```

## 数据流

### 状态管理流程

```
用户操作 → Store Action → Database Service → SQLite
                ↓
            更新State → 触发UI重新渲染
```

### 示例：创建想法卡片

```javascript
// 1. 用户点击创建按钮
handleCreateCard(title, content)

// 2. 调用Store方法
createCard(title, content)

// 3. 执行数据库操作
IdeaCardService.createCard(title, content)

// 4. 更新Store状态
set(state => ({ cards: [newCard, ...state.cards] }))

// 5. UI自动更新
```

## 数据库设计

### 表结构

#### idea_cards 表
```sql
CREATE TABLE idea_cards (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  initial_thought TEXT NOT NULL,
  initial_thought_time TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

#### thoughts 表
```sql
CREATE TABLE thoughts (
  id TEXT PRIMARY KEY,
  card_id TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (card_id) REFERENCES idea_cards (id) ON DELETE CASCADE
);
```

### 索引

```sql
CREATE INDEX idx_thoughts_card_id ON thoughts(card_id);
CREATE INDEX idx_thoughts_created_at ON thoughts(created_at);
```

## 核心功能实现

### 1. 想法卡片展示

**HomeScreen.js**
- 使用 FlatList 渲染卡片列表
- 支持下拉刷新
- 长按卡片触发操作菜单

**IdeaCard.js**
- 显示标题、最初想法、最近2条想法
- 文本截断（最多3行）
- 想法计数显示

### 2. 想法详情

**DetailScreen.js**
- 完整展示所有想法
- 底部输入框添加新想法
- 支持编辑和删除单条想法

### 3. 数据持久化

**database.js**
- 使用 expo-sqlite 进行本地存储
- 同步API（runSync, getAllSync, getFirstSync）
- 事务支持

### 4. 时间处理

**timeUtils.js**
- 智能时间显示（今天、昨天、前天、具体日期）
- 相对时间计算
- 时间格式化

## 开发规范

### 代码风格

- 使用 ES6+ 语法
- 函数组件 + Hooks
- 组件名使用 PascalCase
- 文件名与组件名一致

### 命名约定

- 组件：`ComponentName.js`
- 工具函数：`utilName.js`
- 常量：`CONSTANT_NAME`
- 变量/函数：`camelCase`

### 组件结构

```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ComponentName = ({ prop1, prop2 }) => {
  // 1. Hooks
  const [state, setState] = useState();
  
  // 2. 事件处理函数
  const handleEvent = () => {
    // ...
  };
  
  // 3. 渲染
  return (
    <View style={styles.container}>
      {/* JSX */}
    </View>
  );
};

// 4. 样式
const styles = StyleSheet.create({
  container: {
    // ...
  },
});

export default ComponentName;
```

## 调试技巧

### 1. 查看日志

```javascript
console.log('调试信息:', data);
```

在终端中可以看到实时日志输出。

### 2. React Native Debugger

1. 在手机上摇晃设备
2. 选择 "Debug Remote JS"
3. 在浏览器中打开开发者工具

### 3. 数据库调试

```javascript
// 在 database.js 中添加日志
console.log('执行SQL:', sql);
console.log('查询结果:', result);
```

### 4. 性能分析

使用 React DevTools 和 Performance Monitor：
- 在开发菜单中开启 "Show Perf Monitor"
- 监控 FPS、内存使用等

## 常见问题

### Q: 如何重置数据库？

A: 删除应用重新安装，或在代码中添加：
```javascript
db.execSync('DROP TABLE IF EXISTS idea_cards');
db.execSync('DROP TABLE IF EXISTS thoughts');
initDatabase();
```

### Q: 如何添加新字段？

A: 使用 ALTER TABLE：
```javascript
db.execSync('ALTER TABLE idea_cards ADD COLUMN new_field TEXT');
```

### Q: 如何优化列表性能？

A: 
1. 使用 FlatList 的 `keyExtractor`
2. 实现 `getItemLayout` 优化滚动
3. 使用 `removeClippedSubviews`

### Q: 如何处理异步操作？

A: 
```javascript
const handleAsync = async () => {
  try {
    const result = await someAsyncOperation();
    // 处理结果
  } catch (error) {
    console.error('错误:', error);
  }
};
```

## 测试

### 手动测试清单

- [ ] 创建想法卡片
- [ ] 编辑想法卡片
- [ ] 删除想法卡片
- [ ] 添加新想法
- [ ] 编辑单条想法
- [ ] 删除单条想法
- [ ] 切换排序方式
- [ ] 下拉刷新
- [ ] 长按操作

### 边界情况测试

- [ ] 空标题/内容
- [ ] 超长文本
- [ ] 特殊字符
- [ ] 快速连续操作
- [ ] 网络断开（本地存储应正常工作）

## 性能优化

### 已实现的优化

1. **数据库索引**：加速查询
2. **FlatList**：虚拟化长列表
3. **文本截断**：限制显示行数
4. **状态管理**：Zustand 轻量级方案

### 可以改进的地方

1. **图片懒加载**（如果添加图片功能）
2. **分页加载**（数据量大时）
3. **缓存策略**（减少数据库查询）
4. **动画优化**（使用 Animated API）

## 部署

### 生成APK（Android）

```bash
# 使用 EAS Build
npm install -g eas-cli
eas build -p android
```

### 生成IPA（iOS）

```bash
# 需要 Apple Developer 账号
eas build -p ios
```

### 发布到应用商店

1. 准备应用图标和截图
2. 编写应用描述
3. 设置隐私政策
4. 提交审核

## 后续开发计划

### Phase 2: 云端同步
- [ ] 用户认证系统
- [ ] 云端数据库（Firebase/Supabase）
- [ ] 数据同步逻辑
- [ ] 冲突解决策略

### Phase 3: 功能增强
- [ ] 搜索功能
- [ ] 标签分类
- [ ] 数据导出
- [ ] 深色模式
- [ ] 多语言支持

### Phase 4: 可视化
- [ ] 思维导图
- [ ] 时间轴视图
- [ ] 统计分析
- [ ] 数据可视化

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交代码
4. 发起 Pull Request

## 联系方式

如有技术问题，欢迎交流讨论。

