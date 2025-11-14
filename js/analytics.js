// 数据分析页面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 时间范围选择事件
    const timeRangeSelect = document.getElementById('timeRange');
    const dateRangeDiv = document.querySelector('.date-range');
    
    timeRangeSelect.addEventListener('change', function() {
        if (this.value === 'custom') {
            dateRangeDiv.style.display = 'flex';
        } else {
            dateRangeDiv.style.display = 'none';
        }
    });
    
    // 初始隐藏自定义日期范围
    dateRangeDiv.style.display = 'none';
    
    // 导出报告功能
    const exportBtn = document.querySelector('.btn-primary');
    exportBtn.addEventListener('click', function() {
        // 模拟导出功能
        const timeRange = timeRangeSelect.value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        
        alert(`正在导出数据分析报告\n时间范围: ${timeRange}\n开始日期: ${startDate}\n结束日期: ${endDate}`);
    });
    
    // 表格行点击事件
    const tableRows = document.querySelectorAll('.analytics-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            // 移除其他行的选中状态
            tableRows.forEach(r => r.classList.remove('selected'));
            // 添加当前行选中状态
            this.classList.add('selected');
            
            // 获取日期数据
            const date = this.cells[0].textContent;
            alert(`查看 ${date} 的详细分析数据`);
        });
    });
    
    // 日期范围应用按钮
    const applyBtn = document.querySelector('.date-range .btn');
    applyBtn.addEventListener('click', function() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        
        if (!startDate || !endDate) {
            alert('请选择完整的日期范围');
            return;
        }
        
        if (new Date(startDate) > new Date(endDate)) {
            alert('开始日期不能晚于结束日期');
            return;
        }
        
        // 模拟加载数据
        showLoading('正在加载数据...');
        setTimeout(() => {
            hideLoading();
            alert(`数据已更新为 ${startDate} 至 ${endDate} 的范围`);
        }, 1000);
    });
    
    // 加载动画函数
    function showLoading(message) {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading-overlay';
        loadingDiv.innerHTML = `
            <div class="loading-spinner">
                <i class="fas fa-spinner fa-spin"></i>
                <p>${message}</p>
            </div>
        `;
        
        loadingDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        
        document.body.appendChild(loadingDiv);
    }
    
    function hideLoading() {
        const loadingDiv = document.querySelector('.loading-overlay');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    }
    
    // 性能排名悬浮效果
    const rankingItems = document.querySelectorAll('.ranking-item');
    rankingItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        item.addEventListener('click', function() {
            const agentName = this.querySelector('.agent-name').textContent;
            alert(`查看 ${agentName} 的详细性能分析`);
        });
    });
});