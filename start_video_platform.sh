#!/bin/bash

# 视频平台启动脚本
# 这个脚本会启动所有必要的服务来运行完整的视频平台

echo "🎬 视频平台启动脚本"
echo "=================="

# 检查必要的工具
check_dependencies() {
    echo "🔍 检查依赖..."
    
    if ! command -v node &> /dev/null; then
        echo "❌ Node.js 未安装"
        exit 1
    fi
    
    if ! command -v go &> /dev/null; then
        echo "❌ Go 未安装"
        exit 1
    fi
    
    echo "✅ 依赖检查完成"
}

# 启动主后端服务 (catcal)
start_main_backend() {
    echo "🚀 启动主后端服务 (catcal)..."
    cd ../catcal
    
    # 检查是否已经运行
    if lsof -Pi :8082 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  主后端服务已在端口 8082 运行"
    else
        echo "📡 启动主后端服务..."
        ./dev.sh &
        sleep 5
        echo "✅ 主后端服务启动完成"
    fi
    
    cd - > /dev/null
}

# 启动视频专用后端服务 (catcal-video)
start_video_backend() {
    echo "🎥 启动视频专用后端服务 (catcal-video)..."
    cd ../catcal-video
    
    # 检查是否已经运行
    if lsof -Pi :8081 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  视频后端服务已在端口 8081 运行"
    else
        echo "📹 启动视频专用后端服务..."
        ./dev.sh &
        sleep 3
        echo "✅ 视频专用后端服务启动完成"
    fi
    
    cd - > /dev/null
}

# 启动门户网站前端
start_frontend() {
    echo "🌐 启动门户网站前端..."
    
    # 检查是否已经运行
    if lsof -Pi :3002 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  前端服务已在端口 3002 运行"
    else
        echo "🎨 启动门户网站前端..."
        npm run dev &
        sleep 3
        echo "✅ 门户网站前端启动完成"
    fi
}

# 健康检查
health_check() {
    echo "🏥 执行健康检查..."
    
    # 检查主后端
    if curl -s http://localhost:8082/health > /dev/null; then
        echo "✅ 主后端服务正常"
    else
        echo "❌ 主后端服务异常"
    fi
    
    # 检查视频后端
    if curl -s http://localhost:8081/health > /dev/null; then
        echo "✅ 视频后端服务正常"
    else
        echo "❌ 视频后端服务异常"
    fi
    
    # 检查前端
    if curl -s http://localhost:3002 > /dev/null; then
        echo "✅ 前端服务正常"
    else
        echo "❌ 前端服务异常"
    fi
}

# 显示服务信息
show_services() {
    echo ""
    echo "🎯 服务信息"
    echo "=========="
    echo "🌐 门户网站: http://localhost:3002"
    echo "📡 主后端API: http://localhost:8082"
    echo "🎥 视频后端API: http://localhost:8081"
    echo ""
    echo "📋 可用功能:"
    echo "  • 视频上传和播放"
    echo "  • 视频分类和搜索"
    echo "  • 点赞和评论"
    echo "  • 视频详情页面"
    echo "  • 响应式设计"
    echo ""
    echo "🔧 测试建议:"
    echo "  1. 访问 http://localhost:3002/videos"
    echo "  2. 尝试上传视频文件"
    echo "  3. 浏览视频列表"
    echo "  4. 点击视频查看详情"
    echo "  5. 测试点赞和评论功能"
    echo ""
}

# 主函数
main() {
    check_dependencies
    start_main_backend
    start_video_backend
    start_frontend
    
    # 等待服务启动
    echo "⏳ 等待服务启动..."
    sleep 5
    
    health_check
    show_services
    
    echo "🎉 视频平台启动完成！"
    echo "按 Ctrl+C 停止所有服务"
    
    # 保持脚本运行
    wait
}

# 清理函数
cleanup() {
    echo ""
    echo "🛑 正在停止服务..."
    
    # 停止前端
    pkill -f "npm run dev" 2>/dev/null || true
    
    # 停止后端服务
    pkill -f "catcal" 2>/dev/null || true
    pkill -f "catcal-video" 2>/dev/null || true
    
    echo "✅ 所有服务已停止"
    exit 0
}

# 设置信号处理
trap cleanup SIGINT SIGTERM

# 运行主函数
main
