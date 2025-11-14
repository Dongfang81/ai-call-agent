// Agent管理页面JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    
    // 选择全部功能
    const selectAllCheckbox = document.querySelector('.select-all');
    const selectItemCheckboxes = document.querySelectorAll('.select-item');
    
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const isChecked = this.checked;
            selectItemCheckboxes.forEach(checkbox => {
                checkbox.checked = isChecked;
            });
            
            updateSelectedCount();
            updateBulkActions();
        });
    }
    
    // 单个选择框事件
    selectItemCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateSelectedCount();
            updateBulkActions();
            updateSelectAllState();
        });
    });
    
    // 更新选择数量
    function updateSelectedCount() {
        const selectedCount = document.querySelectorAll('.select-item:checked').length;
        const selectedText = document.querySelector('.selected-count');
        
        if (!selectedText) {
            const countElement = document.createElement('span');
            countElement.className = 'selected-count';
            countElement.style.cssText = 'margin-left: 12px; color: #3b82f6; font-weight: 500;';
            
            const cardActions = document.querySelector('.card-actions');
            if (cardActions) {
                cardActions.appendChild(countElement);
            }
        }
        
        const currentSelectedText = document.querySelector('.selected-count');
        if (currentSelectedText) {
            if (selectedCount > 0) {
                currentSelectedText.textContent = `已选择 ${selectedCount} 个Agent`;
            } else {
                currentSelectedText.remove();
            }
        }
    }
    
    // 更新全选状态
    function updateSelectAllState() {
        const selectedCount = document.querySelectorAll('.select-item:checked').length;
        const totalCount = selectItemCheckboxes.length;
        
        if (selectAllCheckbox) {
            if (selectedCount === 0) {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = false;
            } else if (selectedCount === totalCount) {
                selectAllCheckbox.checked = true;
                selectAllCheckbox.indeterminate = false;
            } else {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = true;
            }
        }
    }
    
    // 更新批量操作按钮
    function updateBulkActions() {
        const selectedCount = document.querySelectorAll('.select-item:checked').length;
        const bulkActions = document.querySelector('.bulk-actions');
        
        if (!bulkActions) {
            if (selectedCount > 0) {
                createBulkActions();
            }
        } else {
            if (selectedCount === 0) {
                bulkActions.remove();
            } else {
                updateBulkActionsText(selectedCount);
            }
        }
    }
    
    // 创建批量操作栏
    function createBulkActions() {
        const bulkActions = document.createElement('div');
        bulkActions.className = 'bulk-actions';
        bulkActions.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 16px 24px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 16px;
            z-index: 1000;
        `;
        
        bulkActions.innerHTML = `
            <span class="bulk-selected-count">已选择 0 个Agent</span>
            <div class="bulk-buttons">
                <button class="btn btn-outline btn-sm" onclick="startSelectedAgents()">
                    <i class="fas fa-play"></i> 启动
                </button>
                <button class="btn btn-outline btn-sm" onclick="stopSelectedAgents()">
                    <i class="fas fa-stop"></i> 停止
                </button>
                <button class="btn btn-outline btn-sm" onclick="deleteSelectedAgents()">
                    <i class="fas fa-trash"></i> 删除
                </button>
                <button class="btn btn-outline btn-sm" onclick="clearSelection()">
                    <i class="fas fa-times"></i> 取消选择
                </button>
            </div>
        `;
        
        document.body.appendChild(bulkActions);
    }
    
    // 更新批量操作文本
    function updateBulkActionsText(count) {
        const countElement = document.querySelector('.bulk-selected-count');
        if (countElement) {
            countElement.textContent = `已选择 ${count} 个Agent`;
        }
    }
    
    // 批量操作函数
    window.startSelectedAgents = function() {
        const selectedIds = getSelectedAgentIds();
        if (selectedIds.length > 0) {
            showToast(`正在启动 ${selectedIds.length} 个Agent...`);
            // 模拟API调用
            setTimeout(() => {
                showToast('Agent启动成功');
            }, 1000);
        }
    };
    
    window.stopSelectedAgents = function() {
        const selectedIds = getSelectedAgentIds();
        if (selectedIds.length > 0) {
            showToast(`正在停止 ${selectedIds.length} 个Agent...`);
            // 模拟API调用
            setTimeout(() => {
                showToast('Agent停止成功');
            }, 1000);
        }
    };
    
    window.deleteSelectedAgents = function() {
        const selectedIds = getSelectedAgentIds();
        if (selectedIds.length > 0) {
            if (confirm(`确定要删除选中的 ${selectedIds.length} 个Agent吗？此操作不可撤销。`)) {
                showToast(`正在删除 ${selectedIds.length} 个Agent...`);
                // 模拟API调用
                setTimeout(() => {
                    showToast('Agent删除成功');
                    clearSelection();
                }, 1000);
            }
        }
    };
    
    window.clearSelection = function() {
        selectItemCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        updateSelectedCount();
        updateBulkActions();
        updateSelectAllState();
    };
    
    // 获取选中的Agent ID
    function getSelectedAgentIds() {
        const selectedIds = [];
        selectItemCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const agentId = checkbox.closest('tr').querySelector('.agent-id').textContent;
                selectedIds.push(agentId);
            }
        });
        return selectedIds;
    }
    
    // 搜索功能
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performSearch(this.value);
            }, 300);
        });
    }
    
    // 执行搜索
    function performSearch(query) {
        const rows = document.querySelectorAll('.agent-table tbody tr');
        let visibleCount = 0;
        
        rows.forEach(row => {
            const agentName = row.querySelector('.agent-name').textContent.toLowerCase();
            const agentId = row.querySelector('.agent-id').textContent.toLowerCase();
            const agentType = row.querySelector('.badge').textContent.toLowerCase();
            const agentStatus = row.querySelector('.status-text').textContent.toLowerCase();
            const agentIndustry = row.querySelector('.industry-tag').textContent.toLowerCase();
            
            const searchText = query.toLowerCase();
            const isVisible = agentName.includes(searchText) || 
                            agentId.includes(searchText) ||
                            agentType.includes(searchText) ||
                            agentStatus.includes(searchText) ||
                            agentIndustry.includes(searchText);
            
            row.style.display = isVisible ? '' : 'none';
            if (isVisible) visibleCount++;
        });
        
        updateSearchResults(visibleCount);
    }
    
    // 更新搜索结果
    function updateSearchResults(count) {
        const totalCount = document.querySelector('.total-count');
        if (totalCount) {
            const searchInput = document.querySelector('.search-input');
            if (searchInput.value) {
                totalCount.textContent = `找到 ${count} 个Agent`;
            } else {
                totalCount.textContent = '共 148 个Agent';
            }
        }
    }
    
    // 筛选功能
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            applyFilters();
        });
    });
    
    // 应用筛选
    function applyFilters() {
        const statusFilter = document.querySelector('.filter-select:nth-child(1)').value;
        const typeFilter = document.querySelector('.filter-select:nth-child(2)').value;
        const industryFilter = document.querySelector('.filter-select:nth-child(3)').value;
        
        const rows = document.querySelectorAll('.agent-table tbody tr');
        let visibleCount = 0;
        
        rows.forEach(row => {
            const rowStatus = row.querySelector('.status-text').textContent.toLowerCase();
            const rowType = row.querySelector('.badge').textContent.toLowerCase();
            const rowIndustry = row.querySelector('.industry-tag').textContent.toLowerCase();
            
            const statusMatch = !statusFilter || rowStatus === statusFilter;
            const typeMatch = !typeFilter || rowType.includes(typeFilter);
            const industryMatch = !industryFilter || rowIndustry.includes(industryFilter);
            
            const isVisible = statusMatch && typeMatch && industryMatch;
            row.style.display = isVisible ? '' : 'none';
            if (isVisible) visibleCount++;
        });
        
        updateFilterResults(visibleCount);
    }
    
    // 更新筛选结果
    function updateFilterResults(count) {
        const totalCount = document.querySelector('.total-count');
        if (totalCount) {
            totalCount.textContent = `显示 ${count} 个Agent`;
        }
    }
    
    // 操作按钮事件
    const actionButtons = document.querySelectorAll('.action-buttons .btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const agentName = this.closest('tr').querySelector('.agent-name').textContent;
            const action = this.title;
            
            switch (action) {
                case '查看详情':
                    showAgentDetail(agentName);
                    break;
                case '编辑配置':
                    editAgentConfig(agentName);
                    break;
                case '管理任务':
                    manageAgentTasks(agentName);
                    break;
            }
        });
    });
    
    // 查看详情
    function showAgentDetail(agentName) {
        showToast(`正在查看 ${agentName} 的详细信息`);
        // 在实际应用中，这里会跳转到详情页面或打开模态框
        setTimeout(() => {
            window.location.href = `agent-detail.html?name=${encodeURIComponent(agentName)}`;
        }, 500);
    }
    
    // 编辑配置
    function editAgentConfig(agentName) {
        showToast(`正在编辑 ${agentName} 的配置`);
        // 在实际应用中，这里会打开编辑模态框
    }
    
    // 管理任务
    function manageAgentTasks(agentName) {
        showToast(`正在管理 ${agentName} 的任务`);
        // 在实际应用中，这里会跳转到任务管理页面
    }
    
    // 显示Toast消息
    function showToast(message) {
        const existingToast = document.querySelector('.toast-message');
        if (existingToast) {
            existingToast.remove();
        }
        
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-info-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 24px;
            background: #3b82f6;
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .bulk-actions {
            animation: slideInUp 0.3s ease;
        }
        
        @keyframes slideInUp {
            from { transform: translate(-50%, 100%); opacity: 0; }
            to { transform: translate(-50%, 0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});