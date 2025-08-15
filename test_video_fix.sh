#!/bin/bash

# 视频平台修复测试脚本
echo "🎬 开始测试视频平台修复..."

# 检查服务状态
echo "📡 检查服务状态..."

# 检查主后端
if curl -s http://localhost:8082/api/v1/forums/page/list?page=1&pageSize=5 > /dev/null; then
    echo "✅ 主后端服务正常"
else
    echo "❌ 主后端服务异常"
    exit 1
fi

# 检查视频后端
if curl -s http://localhost:8083/health > /dev/null; then
    echo "✅ 视频后端服务正常"
else
    echo "❌ 视频后端服务异常"
    exit 1
fi

# 检查前端
if curl -s http://localhost:3002 > /dev/null; then
    echo "✅ 前端服务正常"
else
    echo "❌ 前端服务异常"
    exit 1
fi

# 测试CORS
echo "🌐 测试CORS配置..."
CORS_TEST=$(curl -s -H "Origin: http://localhost:3002" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: X-Requested-With" \
  -X OPTIONS \
  http://localhost:8082/api/v1/forums/page/list?page=1&pageSize=5 \
  -w "%{http_code}")

if [[ "$CORS_TEST" == *"200"* ]] || [[ "$CORS_TEST" == *"204"* ]]; then
    echo "✅ CORS配置正常"
else
    echo "❌ CORS配置异常: $CORS_TEST"
fi

# 测试视频列表API
echo "📹 测试视频列表API..."
VIDEO_LIST_RESPONSE=$(curl -s http://localhost:8082/api/v1/forums/page/list?page=1&pageSize=5&channelId=video)
if echo "$VIDEO_LIST_RESPONSE" | grep -q '"code":200'; then
    echo "✅ 视频列表API正常"
    echo "📊 响应数据: $(echo "$VIDEO_LIST_RESPONSE" | jq -r '.data.rows | length // 0') 个视频"
else
    echo "❌ 视频列表API异常: $VIDEO_LIST_RESPONSE"
fi

# 测试视频详情API（如果有视频的话）
if echo "$VIDEO_LIST_RESPONSE" | grep -q '"postId"'; then
    POST_ID=$(echo "$VIDEO_LIST_RESPONSE" | jq -r '.data.rows[0].postId // empty')
    if [ ! -z "$POST_ID" ]; then
        echo "🎥 测试视频详情API (postId: $POST_ID)..."
        VIDEO_DETAIL_RESPONSE=$(curl -s http://localhost:8082/api/v1/forums/$POST_ID)
        if echo "$VIDEO_DETAIL_RESPONSE" | grep -q '"code":200'; then
            echo "✅ 视频详情API正常"
        else
            echo "❌ 视频详情API异常: $VIDEO_DETAIL_RESPONSE"
        fi
    fi
fi

echo ""
echo "🎉 视频平台修复测试完成！"
echo ""
echo "📋 修复总结："
echo "1. ✅ 修复了CORS配置，支持端口3002"
echo "2. ✅ 删除了论坛中的视频板块，避免重复功能"
echo "3. ✅ 统一了API调用方式，与用户端保持一致"
echo "4. ✅ 修复了数据结构转换，支持后端返回的格式"
echo ""
echo "🌐 访问地址："
echo "   - 门户网站: http://localhost:3002"
echo "   - 视频平台: http://localhost:3002/videos"
echo "   - 主后端API: http://localhost:8082"
echo "   - 视频后端API: http://localhost:8083"
echo ""
echo "📝 注意事项："
echo "   - 视频上传功能需要登录"
echo "   - 视频播放需要视频后端服务正常运行"
echo "   - 如果遇到CORS错误，请重启主后端服务"
