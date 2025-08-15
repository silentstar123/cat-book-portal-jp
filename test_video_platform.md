# 视频平台功能测试指南

## 概述
这个视频平台包含以下组件：
- **门户网站前端** (quantum-lab): React + TypeScript + Tailwind CSS
- **主后端服务** (catcal): Go + Echo框架
- **视频专用后端** (catcal-video): Go + 视频处理服务

## 启动步骤

### 1. 启动主后端服务 (catcal)
```bash
cd ../catcal
./dev.sh
```
服务将在 http://localhost:8082 启动

### 2. 启动视频专用后端服务 (catcal-video)
```bash
cd ../catcal-video
./dev.sh
```
服务将在 http://localhost:8081 启动

### 3. 启动门户网站前端
```bash
# 在quantum-lab目录下
npm run dev
```
前端将在 http://localhost:3002 启动

## 功能测试

### 1. 视频列表页面
- 访问: http://localhost:3002/videos
- 测试功能:
  - 查看视频列表
  - 分类筛选
  - 搜索功能
  - 排序功能

### 2. 视频上传
- 点击"動画をアップロード"按钮
- 选择视频文件 (支持 MP4, MOV, AVI, WMV, FLV, WebM)
- 填写标题、描述、分类、标签
- 点击"投稿する"上传

### 3. 视频播放
- 点击视频卡片进入详情页面
- 测试视频播放功能
- 测试播放控制 (播放/暂停/音量/全屏)

### 4. 互动功能
- **点赞**: 点击心形图标
- **评论**: 在评论区输入评论并发送
- **分享**: 点击分享按钮

### 5. 视频详情页面
- 访问: http://localhost:3002/videos/{videoId}
- 测试功能:
  - 视频播放器
  - 视频信息显示
  - 评论系统
  - 统计信息

## API 端点

### 主后端 API (catcal)
- `GET /api/v1/forums/page/list` - 获取视频列表
- `GET /api/v1/forums/{id}` - 获取单个视频
- `POST /api/v1/forums/video/display` - 上传视频
- `POST /api/v1/posts/{id}/like` - 点赞视频
- `DELETE /api/v1/posts/{id}/unlike` - 取消点赞
- `GET /api/v1/comments/{postId}` - 获取评论
- `POST /api/v1/comments/{postId}` - 发送评论

### 视频专用后端 API (catcal-video)
- `GET /api/v1/videos/list` - 获取视频列表
- `POST /api/v1/videos/upload` - 上传视频
- `GET /api/v1/play/{videoId}/stream` - 视频流播放
- `GET /api/v1/thumbnails/{videoId}` - 获取缩略图

## 技术特性

### 前端特性
- **响应式设计**: 支持桌面和移动设备
- **现代化UI**: 使用Tailwind CSS和shadcn/ui组件
- **TypeScript**: 类型安全的代码
- **React Router**: 单页应用路由
- **状态管理**: React Hooks

### 后端特性
- **微服务架构**: 主服务和视频服务分离
- **视频处理**: 支持多种视频格式
- **流式播放**: 支持视频断点续传
- **缩略图生成**: 自动生成视频缩略图
- **RESTful API**: 标准化的API设计

### 视频处理特性
- **格式支持**: MP4, MOV, AVI, WMV, FLV, WebM
- **文件大小限制**: 100MB
- **转码支持**: 自动视频转码
- **HLS/DASH**: 自适应码率流媒体
- **缩略图**: 自动生成视频预览图

## 故障排除

### 常见问题

1. **视频无法播放**
   - 检查视频文件格式是否支持
   - 确认视频服务是否正常运行
   - 检查浏览器控制台错误信息

2. **上传失败**
   - 检查文件大小是否超过100MB
   - 确认文件格式是否支持
   - 检查网络连接

3. **API请求失败**
   - 确认后端服务是否启动
   - 检查端口是否被占用
   - 查看服务日志

### 日志查看

```bash
# 查看主后端日志
cd ../catcal
tail -f server.log

# 查看视频后端日志
cd ../catcal-video
# 日志通常在控制台输出
```

## 开发建议

1. **测试数据**: 使用小文件进行测试
2. **浏览器兼容性**: 测试不同浏览器
3. **移动端测试**: 确保移动端体验良好
4. **性能优化**: 监控视频加载时间
5. **错误处理**: 完善错误提示信息

## 下一步开发

1. **用户认证**: 添加用户登录系统
2. **视频管理**: 用户视频管理功能
3. **推荐算法**: 智能视频推荐
4. **直播功能**: 实时视频直播
5. **社交功能**: 用户关注和分享
