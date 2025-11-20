# 快速启动指南

## 5分钟快速上手

### 第一步：安装依赖

打开终端（PowerShell 或 CMD），进入项目目录：

```bash
cd "C:\Users\Lenovo\Desktop\ai coding projects\whisper"
```

依赖已经安装完成，如果需要重新安装：

```bash
npm install
```

### 第二步：启动开发服务器

```bash
npm start
```

或者清除缓存后启动：

```bash
npm run start:clear
```

### 第三步：在手机上打开

1. **下载 Expo Go**
   - iOS: App Store 搜索 "Expo Go"
   - Android: Google Play 搜索 "Expo Go"

2. **扫描二维码**
   - 打开 Expo Go 应用
   - 点击 "Scan QR Code"
   - 扫描终端显示的二维码

3. **等待加载**
   - 首次加载可能需要1-2分钟
   - 加载完成后即可使用

## 常用命令

```bash
# 启动开发服务器
npm start

# 清除缓存后启动
npm run start:clear

# 通过隧道启动（网络受限时使用）
npm run tunnel
```

## 开发菜单

在手机上摇晃设备，可以打开开发菜单：

- **Reload**: 重新加载应用
- **Debug Remote JS**: 远程调试
- **Show Perf Monitor**: 性能监控
- **Toggle Inspector**: 元素检查器

## 热重载

修改代码后，应用会自动重新加载。如果没有自动重载：

1. 在终端按 `r` 键手动重载
2. 或在手机上摇晃设备，选择 "Reload"

## 故障排除

### 问题1：无法连接到开发服务器

**解决方案**：
- 确保手机和电脑在同一个 WiFi 网络
- 关闭防火墙或添加例外
- 使用隧道模式：`npm run tunnel`

### 问题2：应用崩溃

**解决方案**：
```bash
# 清除缓存重新启动
npm run start:clear
```

### 问题3：依赖安装失败

**解决方案**：
```bash
# 删除 node_modules 重新安装
rm -rf node_modules
npm install
```

### 问题4：数据库错误

**解决方案**：
- 卸载应用重新安装
- 数据库会自动重新初始化

## 下一步

- 阅读 [使用指南](USAGE_GUIDE.md) 了解功能详情
- 阅读 [开发文档](DEVELOPMENT.md) 了解技术细节
- 查看 [README](README.md) 了解项目概况

## 需要帮助？

如果遇到问题：
1. 查看终端的错误日志
2. 检查手机上的错误提示
3. 参考故障排除部分
4. 联系开发团队

祝你使用愉快！🎉

