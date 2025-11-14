#!/bin/bash

# GitHub Pages 部署脚本
# 使用方法：将 YOUR_GITHUB_USERNAME 和 YOUR_REPO_NAME 替换为实际值

echo "🚀 开始部署AI呼叫智能体平台到GitHub Pages..."

# 检查Git状态
echo "📊 检查Git状态..."
git status

# 添加远程仓库（替换以下URL为你的仓库URL）
echo "🔗 添加远程仓库..."
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/ai-call-agent.git

# 推送代码到GitHub
echo "📤 推送代码到GitHub..."
git branch -M main
git push -u origin main

echo "✅ 代码推送完成！"
echo ""
echo "📝 接下来需要在GitHub上启用Pages功能："
echo "1. 进入你的GitHub仓库"
echo "2. 点击 Settings → Pages"
echo "3. 在 Source 部分选择 'Deploy from a branch'"
echo "4. 选择分支 'main' 和文件夹 '/ (root)'"
echo "5. 点击 Save"
echo ""
echo "🌐 你的网站将在几分钟后可通过以下地址访问："
echo "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/"
echo ""
echo "🎉 部署完成！"