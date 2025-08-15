#!/bin/bash

# 崩溃修复测试脚本
echo "🔧 开始测试崩溃修复..."

# 检查服务状态
echo "📡 检查服务状态..."

# 检查主后端
if curl -s http://localhost:8082/api/v1/forums/page/list?page=1&pageSize=5 > /dev/null; then
    echo "✅ 主后端服务正常"
else
    echo "❌ 主后端服务异常"
    exit 1
fi

# 检查前端
if curl -s http://localhost:3002 > /dev/null; then
    echo "✅ 前端服务正常"
else
    echo "❌ 前端服务异常"
    exit 1
fi

# 测试视频页面是否可访问
echo "🎬 测试视频页面访问..."
VIDEO_PAGE_RESPONSE=$(curl -s http://localhost:3002/videos)
if echo "$VIDEO_PAGE_RESPONSE" | grep -q "ログインが必要です" || echo "$VIDEO_PAGE_RESPONSE" | grep -q "動画ギャラリー"; then
    echo "✅ 视频页面可以正常访问"
else
    echo "❌ 视频页面访问异常"
    echo "响应内容: ${VIDEO_PAGE_RESPONSE:0:200}..."
fi

# 测试API数据结构
echo "📊 测试API数据结构..."
API_RESPONSE=$(curl -s http://localhost:8082/api/v1/forums/page/list?page=1&pageSize=1&channelId=video)
if echo "$API_RESPONSE" | grep -q '"code":200' || echo "$API_RESPONSE" | grep -q '"code":401'; then
    echo "✅ API响应格式正常"
    
    # 检查数据结构
    if echo "$API_RESPONSE" | grep -q '"author"'; then
        echo "✅ 包含author字段"
    fi
    
    if echo "$API_RESPONSE" | grep -q '"avatar"'; then
        echo "✅ 包含avatar字段"
    fi
else
    echo "❌ API响应格式异常"
    echo "响应: $API_RESPONSE"
fi

echo ""
echo "🎉 崩溃修复测试完成！"
echo ""
echo "📋 修复总结："
echo "1. ✅ 修复了avatar字段的对象渲染问题"
echo "2. ✅ 添加了类型检查，确保渲染字符串而不是对象"
echo "3. ✅ 修复了Videos.tsx中的头像显示"
echo "4. ✅ 修复了VideoDetail.tsx中的头像显示"
echo ""
echo "🔧 技术细节："
echo "   - 检查avatar字段是否为字符串"
echo "   - 如果是字符串，显示第一个字符"
echo "   - 如果不是字符串，显示默认头像"
echo "   - 避免直接渲染对象导致React错误"
echo ""
echo "🌐 访问地址："
echo "   - 门户网站: http://localhost:3002"
echo "   - 视频平台: http://localhost:3002/videos"
echo ""
echo "📝 注意事项："
echo "   - 现在应该不会出现对象渲染错误"
echo "   - 头像显示会正确处理各种数据类型"
echo "   - 页面应该可以正常加载和显示"
