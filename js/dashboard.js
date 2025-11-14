// 仪表盘页面JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    // 模拟动态数据更新
    function updateDashboardData() {
        const metrics = document.querySelectorAll('.metric-value');
        
        // 模拟实时数据变化
        metrics.forEach(metric => {
            const currentValue = parseInt(metric.textContent.replace(/[^0-9]/g, ''));
            const randomChange = Math.floor(Math.random() * 100) - 50; // -50到+50的随机变化
            const newValue = Math.max(0, currentValue + randomChange);
            
            // 动画效果更新数值
            animateValue(metric, currentValue, newValue, 1000);
        });
        
        // 更新趋势指示器
        updateTrendIndicators();
    }
    
    // 数值动画函数
    function animateValue(element, start, end, duration) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // 缓动函数
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const value = Math.floor(start + (end - start) * easeOutQuart);
            
            // 格式化数值
            const formattedValue = formatNumber(value);
            element.textContent = formattedValue;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    // 数值格式化
    function formatNumber(num) {
        if (num >= 10000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    
    // 更新趋势指示器
    function updateTrendIndicators() {
        const trends = document.querySelectorAll('.metric-trend');
        
        trends.forEach(trend => {
            const isPositive = Math.random() > 0.5;
            const change = (Math.random() * 10).toFixed(1);
            
            if (isPositive) {
                trend.innerHTML = '<i class="fas fa-arrow-up"></i> ' + change + '%';
                trend.className = 'metric-trend positive';
            } else {
                trend.innerHTML = '<i class="fas fa-arrow-down"></i> ' + change + '%';
                trend.className = 'metric-trend negative';
            }
        });
    }
    
    // 时间筛选器功能
    const timeRangeSelect = document.getElementById('timeRange');
    if (timeRangeSelect) {
        timeRangeSelect.addEventListener('change', function() {
            const selectedRange = this.value;
            
            // 显示加载状态
            showLoadingState();
            
            // 模拟API调用延迟
            setTimeout(() => {
                updateDashboardData();
                hideLoadingState();
                
                // 显示成功消息
                showToast(`已切换到${getRangeName(selectedRange)}数据`);
            }, 800);
        });
    }
    
    // 获取范围名称
    function getRangeName(range) {
        const ranges = {
            'today': '今日',
            'week': '本周',
            'month': '本月'
        };
        return ranges[range] || '未知';
    }
    
    // 显示加载状态
    function showLoadingState() {
        const metrics = document.querySelectorAll('.metric-card');
        metrics.forEach(card => {
            card.style.opacity = '0.7';
            card.style.pointerEvents = 'none';
        });
    }
    
    // 隐藏加载状态
    function hideLoadingState() {
        const metrics = document.querySelectorAll('.metric-card');
        metrics.forEach(card => {
            card.style.opacity = '1';
            card.style.pointerEvents = 'auto';
        });
    }
    
    // 显示Toast消息
    function showToast(message) {
        // 移除已存在的toast
        const existingToast = document.querySelector('.toast-message');
        if (existingToast) {
            existingToast.remove();
        }
        
        // 创建新的toast
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // 添加样式
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 24px;
            background: #10b981;
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        // 3秒后自动消失
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // 刷新按钮功能
    const refreshButton = document.querySelector('.nav-icon .fa-sync-alt');
    if (refreshButton) {
        refreshButton.closest('.nav-icon').addEventListener('click', function() {
            // 显示刷新动画
            this.style.animation = 'spin 1s linear';
            
            // 更新数据
            updateDashboardData();
            
            // 显示成功消息
            showToast('数据已刷新');
            
            // 重置动画
            setTimeout(() => {
                this.style.animation = '';
            }, 1000);
        });
    }
    
    // 搜索功能
    const searchButton = document.querySelector('.nav-icon .fa-search');
    if (searchButton) {
        searchButton.closest('.nav-icon').addEventListener('click', function() {
            const searchTerm = prompt('请输入搜索内容:');
            if (searchTerm) {
                showToast(`搜索: ${searchTerm}`);
            }
        });
    }
    
    // 通知功能
    const notificationButton = document.querySelector('.nav-icon .fa-bell');
    if (notificationButton) {
        notificationButton.closest('.nav-icon').addEventListener('click', function() {
            showNotificationModal();
        });
    }
    
    // 显示通知模态框
    function showNotificationModal() {
        const modal = document.createElement('div');
        modal.className = 'notification-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>系统通知</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="notification-item">
                        <i class="fas fa-info-circle"></i>
                        <div class="notification-content">
                            <div class="notification-title">系统维护通知</div>
                            <div class="notification-time">2小时前</div>
                        </div>
                    </div>
                    <div class="notification-item">
                        <i class="fas fa-exclamation-triangle"></i>
                        <div class="notification-content">
                            <div class="notification-title">Agent离线提醒</div>
                            <div class="notification-time">1天前</div>
                        </div>
                    </div>
                    <div class="notification-item">
                        <i class="fas fa-check-circle"></i>
                        <div class="notification-content">
                            <div class="notification-title">任务已完成</div>
                            <div class="notification-time">3天前</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 添加模态框样式
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        `;
        
        modal.querySelector('.modal-content').style.cssText = `
            background: white;
            border-radius: 12px;
            width: 400px;
            max-width: 90vw;
            max-height: 80vh;
            overflow: auto;
        `;
        
        document.body.appendChild(modal);
        
        // 关闭按钮事件
        modal.querySelector('.close-btn').addEventListener('click', function() {
            modal.remove();
        });
        
        // 点击背景关闭
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
    
    // 快速操作按钮事件
    const quickActionButtons = document.querySelectorAll('.quick-action-card .btn');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.closest('.quick-action-card').querySelector('h3').textContent;
            showToast(`开始执行: ${action}`);
        });
    });
    
    // 初始化数据
    updateDashboardData();
    
    // 定时更新数据（每30秒）
    setInterval(updateDashboardData, 30000);
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .notification-modal .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .notification-modal .modal-body {
            padding: 20px;
        }
        
        .notification-item {
            display: flex;
            align-items: center;
            padding: 12px;
            margin-bottom: 8px;
            border-radius: 8px;
            transition: background 0.3s ease;
        }
        
        .notification-item:hover {
            background: #f9fafb;
        }
        
        .notification-item i {
            margin-right: 12px;
            font-size: 18px;
        }
        
        .notification-item i.fa-info-circle {
            color: #3b82f6;
        }
        
        .notification-item i.fa-exclamation-triangle {
            color: #f59e0b;
        }
        
        .notification-item i.fa-check-circle {
            color: #10b981;
        }
        
        .notification-title {
            font-weight: 500;
            color: #1f2937;
        }
        
        .notification-time {
            font-size: 12px;
            color: #6b7280;
        }
        
        .close-btn {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #6b7280;
        }
        
        .close-btn:hover {
            color: #374151;
        }
    `;
    document.head.appendChild(style);
});