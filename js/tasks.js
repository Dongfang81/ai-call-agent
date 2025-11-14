// 外呼任务管理页面JavaScript

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializeTasks();
    initializeTaskForm();
    initializeBulkActions();
    initializeTaskFilters();
});

// 初始化任务列表
function initializeTasks() {
    const taskList = document.getElementById('taskList');
    
    // 模拟任务数据
    const tasks = [
        {
            id: 'T001',
            name: '客户回访任务',
            agent: '销售助理Agent',
            status: 'running',
            calls: 156,
            success: 89,
            createTime: '2025-01-15 09:30',
            startTime: '2025-01-15 10:00',
            endTime: '2025-01-15 18:00'
        },
        {
            id: 'T002',
            name: '产品推广活动',
            agent: '营销推广Agent',
            status: 'completed',
            calls: 234,
            success: 156,
            createTime: '2025-01-14 14:20',
            startTime: '2025-01-14 09:00',
            endTime: '2025-01-14 17:00'
        },
        {
            id: 'T003',
            name: '满意度调查',
            agent: '客服Agent',
            status: 'paused',
            calls: 89,
            success: 67,
            createTime: '2025-01-13 11:15',
            startTime: '2025-01-13 14:00',
            endTime: '2025-01-13 17:00'
        },
        {
            id: 'T004',
            name: '新客户开发',
            agent: '销售助理Agent',
            status: 'failed',
            calls: 23,
            success: 5,
            createTime: '2025-01-12 10:45',
            startTime: '2025-01-12 09:00',
            endTime: '2025-01-12 12:00'
        }
    ];
    
    // 渲染任务列表
    renderTaskList(tasks);
}

// 渲染任务列表
function renderTaskList(tasks) {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = createTaskItem(task);
        taskList.appendChild(taskItem);
    });
}

// 创建单个任务项
function createTaskItem(task) {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.setAttribute('data-task-id', task.id);
    
    // 状态样式映射
    const statusConfig = {
        'running': { class: 'status-running', icon: 'fas fa-play-circle', text: '进行中' },
        'completed': { class: 'status-completed', icon: 'fas fa-check-circle', text: '已完成' },
        'paused': { class: 'status-paused', icon: 'fas fa-pause-circle', text: '已暂停' },
        'failed': { class: 'status-failed', icon: 'fas fa-exclamation-circle', text: '失败' }
    };
    
    const statusInfo = statusConfig[task.status];
    
    taskItem.innerHTML = `
        <div class="task-checkbox">
            <input type="checkbox" class="select-item" onchange="updateSelectedCount()">
        </div>
        <div class="task-info">
            <div class="task-header">
                <span class="task-name">${task.name}</span>
                <span class="task-id">${task.id}</span>
            </div>
            <div class="task-details">
                <span class="task-agent">
                    <i class="fas fa-robot"></i>
                    ${task.agent}
                </span>
                <span class="task-stats">
                    <i class="fas fa-phone"></i>
                    呼出: ${task.calls} | 成功: ${task.success}
                </span>
            </div>
            <div class="task-time">
                <span>创建: ${task.createTime}</span>
                <span>执行: ${task.startTime} - ${task.endTime}</span>
            </div>
        </div>
        <div class="task-status">
            <span class="status-badge ${statusInfo.class}">
                <i class="${statusInfo.icon}"></i>
                ${statusInfo.text}
            </span>
            <div class="task-actions">
                <button class="action-btn view-btn" onclick="viewTaskDetails('${task.id}')">
                    <i class="fas fa-eye"></i>
                    查看
                </button>
                <button class="action-btn edit-btn" onclick="editTask('${task.id}')">
                    <i class="fas fa-edit"></i>
                    编辑
                </button>
                <button class="action-btn delete-btn" onclick="deleteTask('${task.id}')">
                    <i class="fas fa-trash"></i>
                    删除
                </button>
            </div>
        </div>
    `;
    
    return taskItem;
}

// 初始化任务表单
function initializeTaskForm() {
    const taskForm = document.getElementById('taskForm');
    
    // 设置默认时间
    const now = new Date();
    const startTime = new Date(now);
    startTime.setHours(now.getHours() + 1);
    
    document.getElementById('startTime').value = formatDateTime(startTime);
    
    const endTime = new Date(startTime);
    endTime.setHours(startTime.getHours() + 8);
    document.getElementById('endTime').value = formatDateTime(endTime);
    
    // 表单提交事件
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        createNewTask();
    });
}

// 格式化日期时间
function formatDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

// 创建新任务
function createNewTask() {
    // 验证表单
    if (!validateTaskForm()) {
        return;
    }
    
    // 收集表单数据
    const formData = {
        taskName: document.getElementById('taskName').value,
        taskType: document.getElementById('taskType').value,
        assignedAgent: document.getElementById('assignedAgent').value,
        phoneList: document.getElementById('phoneList').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        callStrategy: document.getElementById('callStrategy').value
    };
    
    // 模拟创建任务
    showNotification('任务创建成功', 'success');
    
    // 重置表单
    document.getElementById('taskForm').reset();
    
    // 关闭模态框
    closeModal('taskModal');
    
    // 重新加载任务列表
    initializeTasks();
}

// 验证任务表单
function validateTaskForm() {
    const requiredFields = ['taskName', 'phoneList', 'startTime', 'endTime'];
    let isValid = true;
    
    // 清除之前的错误信息
    clearErrors();
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showFieldError(fieldId, '此字段为必填项');
            isValid = false;
        }
    });
    
    // 验证电话号码格式
    const phoneList = document.getElementById('phoneList').value;
    const phoneNumbers = phoneList.split('\n').filter(num => num.trim());
    
    if (phoneNumbers.length === 0) {
        showFieldError('phoneList', '请输入至少一个电话号码');
        isValid = false;
    }
    
    // 验证时间逻辑
    const startTime = new Date(document.getElementById('startTime').value);
    const endTime = new Date(document.getElementById('endTime').value);
    
    if (startTime >= endTime) {
        showFieldError('endTime', '结束时间必须晚于开始时间');
        isValid = false;
    }
    
    return isValid;
}

// 显示字段错误
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #ef4444; font-size: 12px; margin-top: 4px;';
    
    field.parentNode.appendChild(errorDiv);
    field.classList.add('error');
}

// 清除错误信息
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    const errorFields = document.querySelectorAll('.error');
    errorFields.forEach(field => field.classList.remove('error'));
}

// 初始化批量操作
function initializeBulkActions() {
    // 全选功能
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.select-item');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
            updateSelectedCount();
            updateBulkActions();
        });
    }
}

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
    
    if (selectedText) {
        selectedText.textContent = `已选择 ${selectedCount} 个任务`;
    }
}

// 更新批量操作按钮
function updateBulkActions() {
    const selectedCount = document.querySelectorAll('.select-item:checked').length;
    const bulkActions = document.getElementById('bulkActions');
    
    if (selectedCount > 0) {
        if (!bulkActions) {
            createBulkActions();
        }
        bulkActions.style.display = 'flex';
    } else if (bulkActions) {
        bulkActions.style.display = 'none';
    }
}

// 创建批量操作面板
function createBulkActions() {
    const bulkActions = document.createElement('div');
    bulkActions.id = 'bulkActions';
    bulkActions.className = 'bulk-actions';
    bulkActions.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #fff;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 16px;
        z-index: 1000;
    `;
    
    bulkActions.innerHTML = `
        <span class="selected-count">已选择 0 个任务</span>
        <button class="btn btn-secondary" onclick="bulkStartTasks()">
            <i class="fas fa-play"></i>
            批量启动
        </button>
        <button class="btn btn-secondary" onclick="bulkPauseTasks()">
            <i class="fas fa-pause"></i>
            批量暂停
        </button>
        <button class="btn btn-danger" onclick="bulkDeleteTasks()">
            <i class="fas fa-trash"></i>
            批量删除
        </button>
        <button class="btn btn-text" onclick="closeBulkActions()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(bulkActions);
}

// 批量操作函数
function bulkStartTasks() {
    const selectedTasks = getSelectedTasks();
    if (selectedTasks.length === 0) return;
    
    showNotification(`已启动 ${selectedTasks.length} 个任务`, 'success');
    closeBulkActions();
}

function bulkPauseTasks() {
    const selectedTasks = getSelectedTasks();
    if (selectedTasks.length === 0) return;
    
    showNotification(`已暂停 ${selectedTasks.length} 个任务`, 'success');
    closeBulkActions();
}

function bulkDeleteTasks() {
    const selectedTasks = getSelectedTasks();
    if (selectedTasks.length === 0) return;
    
    if (confirm(`确定要删除 ${selectedTasks.length} 个任务吗？此操作不可撤销。`)) {
        showNotification(`已删除 ${selectedTasks.length} 个任务`, 'success');
        closeBulkActions();
    }
}

function closeBulkActions() {
    const bulkActions = document.getElementById('bulkActions');
    if (bulkActions) {
        bulkActions.style.display = 'none';
    }
    
    // 清除所有选择
    const checkboxes = document.querySelectorAll('.select-item:checked');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    updateSelectedCount();
}

// 获取选中的任务
function getSelectedTasks() {
    const selectedCheckboxes = document.querySelectorAll('.select-item:checked');
    const selectedTasks = [];
    
    selectedCheckboxes.forEach(checkbox => {
        const taskItem = checkbox.closest('.task-item');
        if (taskItem) {
            const taskId = taskItem.getAttribute('data-task-id');
            selectedTasks.push(taskId);
        }
    });
    
    return selectedTasks;
}

// 初始化任务筛选器
function initializeTaskFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除其他按钮的激活状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // 添加当前按钮的激活状态
            this.classList.add('active');
            
            // 根据筛选条件过滤任务
            const filter = this.getAttribute('data-filter');
            filterTasks(filter);
        });
    });
}

// 筛选任务
function filterTasks(filter) {
    const taskItems = document.querySelectorAll('.task-item');
    
    taskItems.forEach(item => {
        if (filter === 'all') {
            item.style.display = 'flex';
        } else {
            const status = item.querySelector('.status-badge').className;
            if (status.includes(filter)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

// 查看任务详情
function viewTaskDetails(taskId) {
    showNotification(`查看任务详情: ${taskId}`, 'info');
    // 这里可以打开详细信息的模态框
}

// 编辑任务
function editTask(taskId) {
    showNotification(`编辑任务: ${taskId}`, 'info');
    // 这里可以打开编辑表单
}

// 删除任务
function deleteTask(taskId) {
    if (confirm(`确定要删除任务 ${taskId} 吗？`)) {
        showNotification(`任务 ${taskId} 已删除`, 'success');
        // 这里可以执行实际的删除逻辑
    }
}

// 打开模态框
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// 关闭模态框
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        clearErrors();
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 6px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // 设置背景色
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#3b82f6'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 3秒后自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);