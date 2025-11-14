// 呼叫回顾功能 JavaScript

class CallReview {
    constructor() {
        this.completedCalls = [];
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.filterStatus = 'all';
        this.filterDateRange = { start: null, end: null };
        this.searchKeyword = '';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadCompletedCalls();
        this.renderCallList();
        this.initDatePickers();
    }
    
    bindEvents() {
        // 搜索功能
        document.getElementById('searchCalls').addEventListener('input', (e) => {
            this.searchKeyword = e.target.value;
            this.filterCalls();
        });
        
        // 状态筛选
        document.getElementById('filterStatus').addEventListener('change', (e) => {
            this.filterStatus = e.target.value;
            this.filterCalls();
        });
        
        // 日期筛选
        document.getElementById('applyDateFilter').addEventListener('click', () => {
            this.applyDateFilter();
        });
        
        // 重置筛选
        document.getElementById('resetFilters').addEventListener('click', () => {
            this.resetFilters();
        });
        
        // 导出功能
        document.getElementById('exportCalls').addEventListener('click', () => {
            this.exportCalls();
        });
        
        // 分页
        document.getElementById('prevPage').addEventListener('click', () => {
            this.goToPage(this.currentPage - 1);
        });
        
        document.getElementById('nextPage').addEventListener('click', () => {
            this.goToPage(this.currentPage + 1);
        });
        
        // 显示详情
        document.addEventListener('click', (e) => {
            if (e.target.closest('.view-details-btn')) {
                const callId = e.target.closest('.call-item').dataset.callId;
                this.showCallDetails(callId);
            }
        });
        
        // 关闭详情模态框
        document.getElementById('closeDetails').addEventListener('click', () => {
            this.hideCallDetails();
        });
        
        // 查看评估详情
        document.getElementById('viewEvaluation').addEventListener('click', () => {
            this.showEvaluationDetails();
        });
    }
    
    initDatePickers() {
        // 初始化日期选择器
        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');
        
        // 设置默认日期范围（最近7天）
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - 7);
        
        startDateInput.value = startDate.toISOString().split('T')[0];
        endDateInput.value = endDate.toISOString().split('T')[0];
        
        this.filterDateRange.start = startDate;
        this.filterDateRange.end = endDate;
    }
    
    loadCompletedCalls() {
        // 模拟加载已完成的通话数据
        this.completedCalls = [
            {
                id: 'C20251110123456',
                customer: { name: '张先生', phone: '138****1234' },
                agent: { name: '张经理', type: '金融Agent' },
                duration: '08:24',
                status: '成功完成',
                startTime: new Date('2025-11-10T14:30:25'),
                endTime: new Date('2025-11-10T14:38:49'),
                score: 92,
                evaluation: {
                    overall: '优秀',
                    details: {
                        communication: 95,
                        problemSolving: 90,
                        customerSatisfaction: 88
                    },
                    feedback: 'Agent表现出色，对客户需求理解准确，推荐方案合理'
                },
                conversation: [
                    { speaker: 'agent', text: '您好，这里是AI金融顾问，请问有什么可以帮助您的？', time: '14:30:25' },
                    { speaker: 'customer', text: '你好，我想咨询一下你们的理财产品。', time: '14:30:35' },
                    { speaker: 'agent', text: '好的，我们目前有几种热销的理财产品，请问您对哪种类型比较感兴趣？', time: '14:30:40' },
                    { speaker: 'customer', text: '我想了解一些稳健型的投资产品，风险不要太高。', time: '14:30:55' },
                    { speaker: 'agent', text: '我们有一款年化收益率4.5%的稳健型理财产品，最低投资期限3个月，您觉得怎么样？', time: '14:31:10' },
                    { speaker: 'customer', text: '听起来不错，具体怎么购买呢？', time: '14:33:15' },
                    { speaker: 'agent', text: '您可以通过我们的手机APP或网上银行进行购买，操作非常方便。', time: '14:33:40' }
                ]
            },
            {
                id: 'C20251110123457',
                customer: { name: '李女士', phone: '139****5678' },
                agent: { name: '李专员', type: '电商Agent' },
                duration: '05:18',
                status: '客户挂断',
                startTime: new Date('2025-11-10T15:20:10'),
                endTime: new Date('2025-11-10T15:25:28'),
                score: 65,
                evaluation: {
                    overall: '一般',
                    details: {
                        communication: 70,
                        problemSolving: 60,
                        customerSatisfaction: 65
                    },
                    feedback: '客户在询问产品细节时挂断，建议优化推荐策略'
                },
                conversation: [
                    { speaker: 'agent', text: '您好，欢迎咨询我们的电商服务。', time: '15:20:10' },
                    { speaker: 'customer', text: '我想买一款智能手表，有什么推荐？', time: '15:20:25' },
                    { speaker: 'agent', text: '我们有多款智能手表，请问您有什么预算和功能要求？', time: '15:20:40' },
                    { speaker: 'customer', text: '预算2000左右，要有健康监测功能。', time: '15:21:05' },
                    { speaker: 'agent', text: '推荐您看下XX品牌的智能手表，正好符合您的需求。', time: '15:21:20' }
                ]
            },
            {
                id: 'C20251110123458',
                customer: { name: '王先生', phone: '136****9012' },
                agent: { name: '王顾问', type: '教育Agent' },
                duration: '12:45',
                status: '人工接管',
                startTime: new Date('2025-11-10T16:10:30'),
                endTime: new Date('2025-11-10T16:23:15'),
                score: 85,
                evaluation: {
                    overall: '良好',
                    details: {
                        communication: 80,
                        problemSolving: 85,
                        customerSatisfaction: 90
                    },
                    feedback: '通话中途由人工接管，整体服务体验良好'
                },
                conversation: [
                    { speaker: 'agent', text: '您好，这里是教育咨询中心。', time: '16:10:30' },
                    { speaker: 'customer', text: '我想了解下在线课程的相关信息。', time: '16:10:45' },
                    { speaker: 'agent', text: '好的，我们提供多种在线课程，请问您关注哪个领域？', time: '16:11:00' },
                    { speaker: 'customer', text: '我对编程课程比较感兴趣。', time: '16:11:15' },
                    { speaker: 'agent', text: '我们有一整套编程学习路径，从基础到进阶。', time: '16:11:30' }
                ]
            },
            // 更多模拟数据...
            {
                id: 'C20251111123456',
                customer: { name: '陈女士', phone: '137****3456' },
                agent: { name: '陈经理', type: '客服Agent' },
                duration: '07:32',
                status: '成功完成',
                startTime: new Date('2025-11-11T09:15:20'),
                endTime: new Date('2025-11-11T09:22:52'),
                score: 88,
                evaluation: {
                    overall: '良好',
                    details: {
                        communication: 85,
                        problemSolving: 90,
                        customerSatisfaction: 89
                    },
                    feedback: '问题解决得当，客户表示满意'
                }
            },
            {
                id: 'C20251111123457',
                customer: { name: '刘先生', phone: '135****7890' },
                agent: { name: '刘专员', type: '技术支持Agent' },
                duration: '15:48',
                status: '成功完成',
                startTime: new Date('2025-11-11T14:30:00'),
                endTime: new Date('2025-11-11T14:45:48'),
                score: 95,
                evaluation: {
                    overall: '优秀',
                    details: {
                        communication: 96,
                        problemSolving: 94,
                        customerSatisfaction: 95
                    },
                    feedback: '技术问题解决出色，客户非常满意'
                }
            }
        ];
    }
    
    filterCalls() {
        this.currentPage = 1;
        this.renderCallList();
    }
    
    applyDateFilter() {
        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');
        
        this.filterDateRange.start = startDateInput.value ? new Date(startDateInput.value) : null;
        this.filterDateRange.end = endDateInput.value ? new Date(endDateInput.value) : null;
        
        this.filterCalls();
    }
    
    resetFilters() {
        this.filterStatus = 'all';
        this.searchKeyword = '';
        this.filterDateRange = { start: null, end: null };
        
        document.getElementById('searchCalls').value = '';
        document.getElementById('filterStatus').value = 'all';
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        
        this.filterCalls();
    }
    
    getFilteredCalls() {
        let filtered = this.completedCalls;
        
        // 状态筛选
        if (this.filterStatus !== 'all') {
            filtered = filtered.filter(call => call.status === this.filterStatus);
        }
        
        // 日期筛选
        if (this.filterDateRange.start) {
            filtered = filtered.filter(call => call.startTime >= this.filterDateRange.start);
        }
        if (this.filterDateRange.end) {
            filtered = filtered.filter(call => call.startTime <= this.filterDateRange.end);
        }
        
        // 关键词搜索
        if (this.searchKeyword) {
            const keyword = this.searchKeyword.toLowerCase();
            filtered = filtered.filter(call => 
                call.customer.name.toLowerCase().includes(keyword) ||
                call.customer.phone.includes(keyword) ||
                call.agent.name.toLowerCase().includes(keyword) ||
                call.id.includes(keyword)
            );
        }
        
        return filtered;
    }
    
    renderCallList() {
        const filteredCalls = this.getFilteredCalls();
        const totalPages = Math.ceil(filteredCalls.length / this.itemsPerPage);
        
        // 更新统计信息
        this.renderStats(filteredCalls);
        
        // 分页数据
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const paginatedCalls = filteredCalls.slice(startIndex, startIndex + this.itemsPerPage);
        
        // 渲染通话列表
        const container = document.getElementById('completedCallsList');
        
        if (paginatedCalls.length === 0) {
            container.innerHTML = `
                <div class="no-calls">
                    <i class="fas fa-search"></i>
                    <p>没有找到符合条件的通话记录</p>
                </div>
            `;
        } else {
            container.innerHTML = paginatedCalls.map(call => `
                <div class="call-item" data-call-id="${call.id}">
                    <div class="call-header">
                        <span class="call-id">${call.id}</span>
                        <span class="call-date">${this.formatDate(call.startTime)}</span>
                    </div>
                    <div class="call-body">
                        <div class="call-participants">
                            <div class="participant">
                                <span class="label">客户：</span>
                                <span class="value">${call.customer.name} (${call.customer.phone})</span>
                            </div>
                            <div class="participant">
                                <span class="label">Agent：</span>
                                <span class="value">${call.agent.name} (${call.agent.type})</span>
                            </div>
                        </div>
                        <div class="call-metrics">
                            <div class="metric">
                                <span class="label">时长：</span>
                                <span class="value">${call.duration}</span>
                            </div>
                            <div class="metric">
                                <span class="label">评分：</span>
                                <span class="value score-${this.getScoreLevel(call.score)}">
                                    ${call.score}
                                    <i class="fas fa-star"></i>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="call-footer">
                        <span class="status status-${this.getStatusClass(call.status)}">${call.status}</span>
                        <div class="actions">
                            <button class="btn btn-outline btn-sm view-details-btn">
                                <i class="fas fa-eye"></i>
                                查看详情
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        // 渲染分页
        this.renderPagination(totalPages);
    }
    
    renderStats(calls) {
        const totalCalls = calls.length;
        const successfulCalls = calls.filter(call => call.status === '成功完成').length;
        const averageScore = calls.length > 0 ? 
            Math.round(calls.reduce((sum, call) => sum + call.score, 0) / calls.length) : 0;
        const averageDuration = calls.length > 0 ? 
            this.calculateAverageDuration(calls) : '00:00';
        
        document.getElementById('totalCalls').textContent = totalCalls;
        document.getElementById('successfulCalls').textContent = successfulCalls;
        document.getElementById('averageScore').textContent = averageScore;
        document.getElementById('averageDuration').textContent = averageDuration;
        
        // 计算成功率
        const successRate = totalCalls > 0 ? Math.round((successfulCalls / totalCalls) * 100) : 0;
        document.getElementById('successRate').textContent = `${successRate}%`;
    }
    
    calculateAverageDuration(calls) {
        const totalSeconds = calls.reduce((total, call) => {
            const [minutes, seconds] = call.duration.split(':').map(Number);
            return total + minutes * 60 + seconds;
        }, 0);
        
        const avgSeconds = Math.round(totalSeconds / calls.length);
        const minutes = Math.floor(avgSeconds / 60);
        const seconds = avgSeconds % 60;
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    renderPagination(totalPages) {
        const paginationContainer = document.getElementById('pagination');
        
        if (totalPages <= 1) {
            paginationContainer.style.display = 'none';
            return;
        }
        
        paginationContainer.style.display = 'flex';
        
        document.getElementById('prevPage').disabled = this.currentPage === 1;
        document.getElementById('nextPage').disabled = this.currentPage === totalPages;
        
        document.getElementById('currentPage').textContent = this.currentPage;
        document.getElementById('totalPages').textContent = totalPages;
    }
    
    goToPage(page) {
        const totalPages = Math.ceil(this.getFilteredCalls().length / this.itemsPerPage);
        
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page;
            this.renderCallList();
        }
    }
    
    showCallDetails(callId) {
        const call = this.completedCalls.find(c => c.id === callId);
        if (!call) return;
        
        // 更新详情模态框内容
        document.getElementById('detailCallId').textContent = call.id;
        document.getElementById('detailCustomer').textContent = `${call.customer.name} (${call.customer.phone})`;
        document.getElementById('detailAgent').textContent = `${call.agent.name} (${call.agent.type})`;
        document.getElementById('detailDuration').textContent = call.duration;
        document.getElementById('detailStartTime').textContent = this.formatDateTime(call.startTime);
        document.getElementById('detailEndTime').textContent = this.formatDateTime(call.endTime);
        document.getElementById('detailStatus').textContent = call.status;
        document.getElementById('detailScore').textContent = call.score;
        
        // 渲染对话记录
        this.renderConversation(call.conversation);
        
        // 显示评估信息
        this.renderEvaluation(call.evaluation);
        
        // 显示模态框
        document.getElementById('callDetailsModal').style.display = 'block';
    }
    
    hideCallDetails() {
        document.getElementById('callDetailsModal').style.display = 'none';
    }
    
    renderConversation(conversation) {
        const container = document.getElementById('conversationContent');
        
        if (!conversation || conversation.length === 0) {
            container.innerHTML = '<p class="no-conversation">暂无对话记录</p>';
            return;
        }
        
        container.innerHTML = conversation.map(msg => `
            <div class="message ${msg.speaker}">
                <div class="message-header">
                    <div class="avatar">${msg.speaker === 'agent' ? 'A' : 'C'}</div>
                    <span class="speaker-name">${msg.speaker === 'agent' ? 'Agent' : '客户'}</span>
                </div>
                <div class="message-text">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
            </div>
        `).join('');
    }
    
    renderEvaluation(evaluation) {
        const container = document.getElementById('evaluationContent');
        
        container.innerHTML = `
            <div class="evaluation-summary">
                <h4>${evaluation.overall}</h4>
                <p>${evaluation.feedback}</p>
            </div>
            <div class="evaluation-details">
                <div class="evaluation-chart">
                    <div class="chart-item">
                        <span class="label">沟通能力</span>
                        <div class="progress-bar">
                            <div class="progress" style="width: ${evaluation.details.communication}%"></div>
                        </div>
                        <span class="value">${evaluation.details.communication}%</span>
                    </div>
                    <div class="chart-item">
                        <span class="label">问题解决</span>
                        <div class="progress-bar">
                            <div class="progress" style="width: ${evaluation.details.problemSolving}%"></div>
                        </div>
                        <span class="value">${evaluation.details.problemSolving}%</span>
                    </div>
                    <div class="chart-item">
                        <span class="label">客户满意度</span>
                        <div class="progress-bar">
                            <div class="progress" style="width: ${evaluation.details.customerSatisfaction}%"></div>
                        </div>
                        <span class="value">${evaluation.details.customerSatisfaction}%</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    showEvaluationDetails() {
        // 这里可以添加更详细的评估分析页面
        alert('评估详情功能正在开发中...');
    }
    
    exportCalls() {
        const filteredCalls = this.getFilteredCalls();
        
        if (filteredCalls.length === 0) {
            alert('没有数据可以导出');
            return;
        }
        
        // 创建CSV内容
        const headers = ['通话ID', '客户姓名', '客户电话', 'Agent姓名', 'Agent类型', '开始时间', '结束时间', '通话时长', '状态', '评分'];
        const csvContent = [
            headers.join(','),
            ...filteredCalls.map(call => [
                call.id,
                call.customer.name,
                call.customer.phone,
                call.agent.name,
                call.agent.type,
                this.formatDateTime(call.startTime),
                this.formatDateTime(call.endTime),
                call.duration,
                call.status,
                call.score
            ].join(','))
        ].join('\n');
        
        // 创建下载链接
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `通话记录_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('数据导出成功', 'success');
    }
    
    formatDate(date) {
        return date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }
    
    formatDateTime(date) {
        return date.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
    
    getScoreLevel(score) {
        if (score >= 90) return 'excellent';
        if (score >= 80) return 'good';
        if (score >= 60) return 'average';
        return 'poor';
    }
    
    getStatusClass(status) {
        const statusMap = {
            '成功完成': 'success',
            '客户挂断': 'warning',
            '人工接管': 'info',
            '系统异常': 'error'
        };
        return statusMap[status] || 'default';
    }
    
    showNotification(message, type = 'info') {
        // 同monitor.js中的通知功能
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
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

// 初始化呼叫回顾功能
document.addEventListener('DOMContentLoaded', function() {
    window.review = new CallReview();
});