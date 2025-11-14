# AI呼叫智能体平台

## 项目介绍

AI呼叫智能体平台是基于大语言模型（LLM）和先进语音克隆技术的下一代智能通信平台，致力于为企业提供拟人化、智能化的客户触达和服务解决方案。

## 核心功能

- 🎯 **超拟人化交互**：基于LLM的动态对话生成
- 🎙️ **个性化定制**：支持高精度语音克隆
- 🧠 **智能决策引擎**：实时情感识别和意图理解
- ⚡ **高效运营管理**：多Agent并行工作，支持万级并发呼叫

## 部署到GitHub Pages

### 准备工作
1. 确保有GitHub账号
2. 在GitHub创建新仓库（如：`ai-call-agent`）

### 部署步骤

#### 方法1: 使用部署脚本（推荐）
```bash
# 编辑deploy-to-github.bat文件，将YOUR_GITHUB_USERNAME和YOUR_REPO_NAME替换为实际值
# 然后双击运行deploy-to-github.bat
```

#### 方法2: 手动部署
```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 推送代码
git branch -M main
git push -u origin main
```

### 启用GitHub Pages
1. 进入GitHub仓库
2. 点击 Settings → Pages
3. 选择分支 'main' 和文件夹 '/' (root)
4. 点击 Save

### 访问地址
部署完成后，可通过以下地址访问：
`https://YOUR_USERNAME.github.io/YOUR_REPO/`

## 项目结构

```
AICall/
├── index.html          # 登录页面
├── dashboard.html       # 仪表盘
├── agents.html         # Agent管理
├── tasks.html          # 外呼任务
├── monitor.html        # 实时监控
├── review.html         # 呼叫回顾
├── analytics.html      # 数据分析
├── settings.html        # 系统设置
├── help.html           # 帮助文档
├── create-agent.html   # 创建Agent
├── create-task.html    # 创建任务
├── styles/             # CSS样式文件
│   ├── main.css
│   ├── login.css
│   ├── dashboard.css
│   └── ...
└── js/                 # JavaScript文件
    ├── login.js
    ├── dashboard.js
    ├── agents.js
    └── ...
```

## 技术栈

- **前端**: HTML5, CSS3, JavaScript
- **设计**: 响应式布局，现代UI设计
- **部署**: GitHub Pages (静态网站)

## 使用说明

1. **登录系统**：使用邮箱/手机号和密码登录
2. **仪表盘**：查看关键指标和实时监控
3. **Agent管理**：创建和配置AI呼叫智能体
4. **外呼任务**：设置和管理外呼任务
5. **实时监控**：监听进行中的呼叫
6. **呼叫回顾**：评估已完成通话的效果

## 支持的功能

✅ 用户认证和登录  
✅ 实时通话监听  
✅ 通话接管机制  
✅ 智能评估系统  
✅ 多Agent管理  
✅ 数据分析报表  
✅ 响应式设计  

## 许可证

© 2025 AI呼叫智能体. 保留所有权利.