// 实时监听功能 JavaScript

class CallMonitor {
    constructor() {
        this.activeCalls = [];
        this.currentCall = null;
        this.isListening = false;
        this.autoRefreshInterval = null;
        this.isAutoRefresh = false;
        this.conversationTimer = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadActiveCalls();
        this.startAutoRefresh();
    }
    
    bindEvents() {
        // 自动刷新切换
        document.getElementById('autoRefreshToggle').addEventListener('click', () => {
            this.toggleAutoRefresh();
        });
        
        // 音量控制
        const volumeSlider = document.getElementById('volumeSlider');
        volumeSlider.addEventListener('input', (e) => {
            this.setVolume(e.target.value);
        });
        
        // 音量按钮
        document.querySelectorAll('.volume-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const currentVolume = parseInt(volumeSlider.value);
                if (e.target.closest('.volume-btn').querySelector('.fa-volume-down')) {
                    this.setVolume(Math.max(0, currentVolume - 10));
                } else {
                    this.setVolume(Math.min(100, currentVolume + 10));
                }
            });
        });
        
        // 停止监听
        document.getElementById('stopListening').addEventListener('click', () => {
            this.stopListening();
        });
        
        // 接管通话
        document.getElementById('takeoverCall').addEventListener('click', () => {
            this.showTakeoverConfirm();
        });
        
        // 确认接管
        document.getElementById('confirmTakeover').addEventListener('click', () => {
            this.takeoverCall();
        });
        
        // 取消接管
        document.getElementById('cancelTakeover').addEventListener('click', () => {
            this.hideTakeoverConfirm();
        });
        
        // 继续接管
        document.getElementById('continueTakeover').addEventListener('click', () => {
            this.hideTakeoverSuccess();
        });
        
        // 发送干预指令
        document.getElementById('sendIntervention').addEventListener('click', () => {
            this.sendIntervention();
        });
        
        // 输入框回车发送
        document.getElementById('interventionInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendIntervention();
            }
        });
        
        // 暂停记录
        document.getElementById('pauseTranscription').addEventListener('click', () => {
            this.toggleTranscription();
        });
        
        // 清空记录
        document.getElementById('clearTranscription').addEventListener('click', () => {
            this.clearTranscription();
        });
        
        // 模态框关闭
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });
    }
    
    loadActiveCalls() {
        // 模拟加载进行中的通话
        this.activeCalls = [
            {
                id: 'C20251113123456',
                customer: { name: '张先生', phone: '138****1234' },
                agent: { name: '张经理', type: '金融Agent' },
                duration: '03:45',
                status: '进行中',
                startTime: new Date('2025-11-13T14:30:25')
            },
            {
                id: 'C20251113123457',
                customer: { name: '李女士', phone: '139****5678' },
                agent: { name: '李专员', type: '电商Agent' },
                duration: '02:18',
                status: '进行中',
                startTime: new Date('2025-11-13T14:35:10')
            },
            {
                id: 'C20251113123458',
                customer: { name: '王先生', phone: '136****9012' },
                agent: { name: '王顾问', type: '教育Agent' },
                duration: '05:12',
                status: '进行中',
                startTime: new Date('2025-11-13T14:25:40')
            }
        ];
        
        this.renderActiveCalls();
    }
    
    renderActiveCalls() {
        const container = document.getElementById('activeCallsList');
        const countElement = document.getElementById('activeCallsCount');
        
        countElement.textContent = this.activeCalls.length;
        
        container.innerHTML = this.activeCalls.map(call => `
            <div class="call-item" data-call-id="${call.id}">
                <div class="call-info">
                    <div class="call-main-info">
                        <span class="call-id">${call.id}</span>
                        <span class="call-customer">${call.customer.name}</span>
                        <span class="call-duration">${call.duration}</span>
                    </div>
                    <div class="call-status">
                        <div class="status-indicator recording"></div>
                        <span>${call.status}</span>
                    </div>
                </div>
                <button class="listen-btn" onclick="monitor.startListening('${call.id}')">
                    <i class="fas fa-headphones"></i>
                    开始监听
                </button>
            </div>
        `).join('');
        
        // 添加点击事件
        container.querySelectorAll('.call-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.closest('.listen-btn')) {
                    const callId = item.dataset.callId;
                    this.startListening(callId);
                }
            });
        });
    }
    
    startListening(callId) {
        const call = this.activeCalls.find(c => c.id === callId);
        if (!call) return;
        
        this.currentCall = call;
        this.isListening = true;
        
        // 显示通话详情面板
        document.getElementById('currentCallDetail').style.display = 'block';
        
        // 更新通话信息
        this.updateCallDetail(call);
        
        // 开始模拟实时对话
        this.startSimulatedConversation();
        
        // 高亮选中的通话
        document.querySelectorAll('.call-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.callId === callId) {
                item.classList.add('active');
            }
        });
        
        // 显示开始监听提示
        this.showNotification(`开始监听通话 ${callId}`, 'success');
    }
    
    stopListening() {
        if (!this.isListening) return;
        
        this.isListening = false;
        
        // 隐藏通话详情面板
        document.getElementById('currentCallDetail').style.display = 'none';
        
        // 停止对话模拟
        this.stopSimulatedConversation();
        
        // 清除选中的通话
        document.querySelectorAll('.call-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // 显示停止监听提示
        this.showNotification('已停止监听', 'info');
    }
    
    updateCallDetail(call) {
        document.getElementById('callId').textContent = call.id;
        document.getElementById('customerName').textContent = call.customer.name;
        document.getElementById('customerPhone').textContent = call.customer.phone;
        document.getElementById('agentName').textContent = call.agent.name;
        document.getElementById('agentType').textContent = call.agent.type;
        
        // 开始计时器
        this.startCallTimer();
    }
    
    startCallTimer() {
        let seconds = 0;
        
        const timer = setInterval(() => {
            if (!this.isListening) {
                clearInterval(timer);
                return;
            }
            
            seconds++;
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            document.getElementById('callDuration').textContent = 
                `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }, 1000);
    }
    
    startSimulatedConversation() {
        const conversationContent = document.getElementById('conversationContent');
        
        // 清空对话内容
        conversationContent.innerHTML = '';
        
        // 模拟对话数据
        const conversation = [
            { speaker: 'agent', text: '您好，这里是AI金融顾问，请问有什么可以帮助您的？', time: '14:30:25' },
            { speaker: 'customer', text: '你好，我想咨询一下你们的理财产品。', time: '14:30:35' },
            { speaker: 'agent', text: '好的，我们目前有几种热销的理财产品，请问您对哪种类型比较感兴趣？', time: '14:30:40' },
            { speaker: 'customer', text: '我想了解一些稳健型的投资产品，风险不要太高。', time: '14:30:55' },
            { speaker: 'agent', text: '我们有一款年化收益率4.5%的稳健型理财产品，最低投资期限3个月，您觉得怎么样？', time: '14:31:10' }
        ];
        
        // 逐条显示对话
        let index = 0;
        this.conversationTimer = setInterval(() => {
            if (index >= conversation.length || !this.isListening) {
                clearInterval(this.conversationTimer);
                return;
            }
            
            const message = conversation[index];
            this.addMessageToConversation(message.speaker, message.text, message.time);
            index++;
            
            // 自动滚动到底部
            conversationContent.scrollTop = conversationContent.scrollHeight;
        }, 2000);
    }
    
    stopSimulatedConversation() {
        if (this.conversationTimer) {
            clearInterval(this.conversationTimer);
            this.conversationTimer = null;
        }
    }
    
    addMessageToConversation(speaker, text, time) {
        const conversationContent = document.getElementById('conversationContent');
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${speaker}`;
        
        const avatar = speaker === 'agent' ? 'A' : 'C';
        const speakerName = speaker === 'agent' ? this.currentCall.agent.name : this.currentCall.customer.name;
        
        messageDiv.innerHTML = `
            <div class="message-header">
                <div class="avatar">${avatar}</div>
                <span class="speaker-name">${speakerName}</span>
            </div>
            <div class="message-text">${text}</div>
            <div class="message-time">${time}</div>
        `;
        
        conversationContent.appendChild(messageDiv);
    }
    
    toggleAutoRefresh() {
        this.isAutoRefresh = !this.isAutoRefresh;
        const button = document.getElementById('autoRefreshToggle');
        
        if (this.isAutoRefresh) {
            button.innerHTML = '<i class="fas fa-pause"></i> 暂停刷新';
            button.classList.add('btn-primary');
            this.startAutoRefresh();
        } else {
            button.innerHTML = '<i class="fas fa-sync-alt"></i> 自动刷新';
            button.classList.remove('btn-primary');
            this.stopAutoRefresh();
        }
    }
    
    startAutoRefresh() {
        if (this.autoRefreshInterval) {
            clearInterval(this.autoRefreshInterval);
        }
        
        this.autoRefreshInterval = setInterval(() => {
            if (this.isAutoRefresh) {
                this.loadActiveCalls();
            }
        }, 5000); // 每5秒刷新一次
    }
    
    stopAutoRefresh() {
        if (this.autoRefreshInterval) {
            clearInterval(this.autoRefreshInterval);
            this.autoRefreshInterval = null;
        }
    }
    
    setVolume(volume) {
        document.getElementById('volumeSlider').value = volume;
        // 这里可以添加实际的音量控制逻辑
        console.log(`音量设置为: ${volume}%`);
    }
    
    showTakeoverConfirm() {
        if (!this.isListening) {
            this.showNotification('请先选择要监听的通话', 'warning');
            return;
        }
        
        document.getElementById('takeoverConfirmModal').style.display = 'block';
    }
    
    hideTakeoverConfirm() {
        document.getElementById('takeoverConfirmModal').style.display = 'none';
    }
    
    takeoverCall() {
        if (!this.currentCall) return;
        
        // 模拟接管逻辑
        this.hideTakeoverConfirm();
        
        // 显示接管成功提示
        document.getElementById('takeoverSuccess').style.display = 'block';
        
        // 更新通话状态
        this.currentCall.status = '已接管';
        
        // 添加接管消息到对话
        this.addMessageToConversation('agent', '【系统提示】通话已由人工接管', new Date().toLocaleTimeString());
        
        this.showNotification('通话接管成功', 'success');
        
        // 5秒后自动隐藏成功提示
        setTimeout(() => {
            this.hideTakeoverSuccess();
        }, 5000);
    }
    
    hideTakeoverSuccess() {
        document.getElementById('takeoverSuccess').style.display = 'none';
    }
    
    sendIntervention() {
        const input = document.getElementById('interventionInput');
        const text = input.value.trim();
        
        if (!text) {
            this.showNotification('请输入干预指令', 'warning');
            return;
        }
        
        if (!this.isListening) {
            this.showNotification('请先开始监听通话', 'warning');
            return;
        }
        
        // 添加干预消息到对话
        this.addMessageToConversation('agent', `【干预指令】${text}`, new Date().toLocaleTimeString());
        
        // 清空输入框
        input.value = '';
        
        // 滚动到底部
        const conversationContent = document.getElementById('conversationContent');
        conversationContent.scrollTop = conversationContent.scrollHeight;
        
        this.showNotification('干预指令已发送', 'success');
    }
    
    toggleTranscription() {
        const button = document.getElementById('pauseTranscription');
        const isPaused = button.innerHTML.includes('暂停');
        
        if (isPaused) {
            button.innerHTML = '<i class="fas fa-play"></i> 继续记录';
            this.stopSimulatedConversation();
        } else {
            button.innerHTML = '<i class="fas fa-pause"></i> 暂停记录';
            this.startSimulatedConversation();
        }
    }
    
    clearTranscription() {
        if (!confirm('确定要清空对话记录吗？')) {
            return;
        }
        
        document.getElementById('conversationContent').innerHTML = '';
        this.showNotification('对话记录已清空', 'info');
    }
    
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 显示动画
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // 3秒后自动移除
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// 初始化实时监听功能
document.addEventListener('DOMContentLoaded', function() {
    window.monitor = new CallMonitor();
});

// 添加通知样式
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-left: 4px solid #007bff;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        padding: 15px 20px;
        min-width: 300px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 1000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left-color: #28a745;
    }
    
    .notification-error {
        border-left-color: #dc3545;
    }
    
    .notification-warning {
        border-left-color: #ffc107;
    }
    
    .notification-info {
        border-left-color: #17a2b8;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 1.2em;
    }
    
    .notification-success .notification-content i {
        color: #28a745;
    }
    
    .notification-error .notification-content i {
        color: #dc3545;
    }
    
    .notification-warning .notification-content i {
        color: #ffc107;
    }
    
    .notification-info .notification-content i {
        color: #17a2b8;
    }
`;

// 添加样式到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);