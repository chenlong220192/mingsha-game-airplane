#!/bin/bash

echo "🎮 启动鸣沙打飞机游戏..."
echo ""

# 检查Python版本并启动服务器
if command -v python3 &> /dev/null; then
    echo "✅ 使用Python3启动服务器..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ 使用Python启动服务器..."
    python -m http.server 8000
else
    echo "❌ 错误: 未找到Python"
    echo "请安装Python或使用其他HTTP服务器"
    exit 1
fi

echo ""
echo "🌐 游戏已启动: http://localhost:8000"
echo "按 Ctrl+C 停止服务器" 