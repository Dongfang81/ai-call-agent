// 新建任务页面的JavaScript交互逻辑

let currentStep = 1;

// 初始化页面
function initCreateTask() {
    // 设置默认时间
    setDefaultTimes();
    
    // 绑定表单验证
    bindFormValidation();
    
    // 显示当前步骤
    showStep(currentStep);
}

// 设置默认开始和结束时间
function setDefaultTimes() {
    const now = new Date();
    const startTime = new Date(now);
    const endTime = new Date(now);
    
    // 设置默认开始时间为当前时间
    startTime.setMinutes(startTime.getMinutes() + 10);
    
    // 设置默认结束时间为当天23:59
    endTime.setHours(23, 59, 0, 0);
    
    // 格式化时间格式为 YYYY-MM-DDTHH:mm
    document.getElementById('startTime').value = formatDateTime(startTime);
    document.getElementById('endTime').value = formatDateTime(endTime);
}

// 格式化日期时间为表单输入格式
function formatDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

// 绑定表单验证
function bindFormValidation() {
    // 实时验证表单字段
    const requiredFields = ['taskName', 'taskType', 'assignedAgent', 'phoneList', 'callStrategy'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('input', validateField);
            field.addEventListener('change', validateField);
        }
    });
}

// 验证单个字段
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // 移除之前的错误提示
    removeFieldError(field.id);
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field.id, '此字段为必填项');
        return false;
    }
    
    // 特定字段验证
    switch (field.id) {
        case 'phoneList':
            if (value) {
                const phoneCount = value.split('\n').filter(line => line.trim()).length;
                if (phoneCount === 0) {
                    showFieldError(field.id, '请输入至少一个电话号码');
                    return false;
                }
            }
            break;
        case 'maxCalls':
            if (value < 1 || value > 10) {
                showFieldError(field.id, '最大呼叫次数必须在1-10之间');
                return false;
            }
            break;
    }
    
    return true;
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

// 移除字段错误
function removeFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const existingError = field.parentNode.querySelector('.error-message');
    
    if (existingError) {
        existingError.remove();
    }
    
    field.classList.remove('error');
}

// 验证当前步骤
function validateStep(step) {
    const requiredFields = getRequiredFieldsForStep(step);
    let isValid = true;
    
    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (field && field.hasAttribute('required')) {
            if (!field.value.trim()) {
                showFieldError(fieldId, '此字段为必填项');
                isValid = false;
            }
        }
    }
    
    return isValid;
}

// 获取当前步骤的必填字段
function getRequiredFieldsForStep(step) {
    switch (step) {
        case 1:
            return ['taskName', 'taskType', 'assignedAgent'];
        case 2:
            return ['phoneList'];
        case 3:
            return ['callStrategy'];
        default:
            return [];
    }
}

// 显示指定步骤
function showStep(step) {
    // 隐藏所有步骤内容
    document.querySelectorAll('.wizard-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // 更新步骤状态
    document.querySelectorAll('.step').forEach((stepElement, index) => {
        const stepNumber = index + 1;
        if (stepNumber < step) {
            stepElement.classList.add('completed');
            stepElement.classList.remove('active');
        } else if (stepNumber === step) {
            stepElement.classList.add('active');
            stepElement.classList.remove('completed');
        } else {
            stepElement.classList.remove('active', 'completed');
        }
    });
    
    // 显示当前步骤内容
    const currentContent = document.getElementById(`step-${step}`);
    if (currentContent) {
        currentContent.style.display = 'block';
        
        // 如果是最后一步，更新摘要信息
        if (step === 4) {
            updateSummary();
        }
    }
    
    currentStep = step;
}

// 下一步
function nextStep(targetStep) {
    if (!validateStep(currentStep)) {
        return;
    }
    
    showStep(targetStep);
}

// 上一步
function prevStep(targetStep) {
    showStep(targetStep);
}

// 更新摘要信息
function updateSummary() {
    // 基本信息
    document.getElementById('summary-taskName').textContent = document.getElementById('taskName').value || '未设置';
    document.getElementById('summary-taskType').textContent = getSelectedText('taskType') || '未设置';
    document.getElementById('summary-agent').textContent = getSelectedText('assignedAgent') || '未设置';
    
    // 任务配置
    const phoneList = document.getElementById('phoneList').value;
    const phoneCount = phoneList.split('\n').filter(line => line.trim()).length;
    document.getElementById('summary-phoneCount').textContent = `${phoneCount} 个号码`;
    
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    document.getElementById('summary-callTime').textContent = 
        startTime && endTime ? `${formatDisplayTime(startTime)} - ${formatDisplayTime(endTime)}` : '立即开始';
    
    document.getElementById('summary-concurrent').textContent = 
        `${document.getElementById('concurrentCalls').value || 5} 个并发`;
    
    // 呼叫策略
    document.getElementById('summary-strategy').textContent = getSelectedText('callStrategy') || '未设置';
    
    const maxRetries = document.getElementById('maxRetries').value;
    const retryInterval = document.getElementById('retryInterval').value;
    document.getElementById('summary-retry').textContent = 
        `${maxRetries || 3} 次重试，间隔 ${retryInterval || 30} 分钟`;
    
    const smartFeatures = [];
    if (document.getElementById('optimizeCallTime').checked) {
        smartFeatures.push('时间优化');
    }
    if (document.getElementById('detectBusyTone').checked) {
        smartFeatures.push('忙音识别');
    }
    document.getElementById('summary-smart').textContent = 
        smartFeatures.length > 0 ? smartFeatures.join('、') : '无';
}

// 获取选择框的文本
function getSelectedText(selectId) {
    const select = document.getElementById(selectId);
    return select.options[select.selectedIndex]?.text || '';
}

// 格式化显示时间
function formatDisplayTime(dateTimeStr) {
    if (!dateTimeStr) return '';
    
    const date = new Date(dateTimeStr);
    return date.toLocaleString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 导入号码列表
function importPhoneList() {
    // 模拟文件导入功能
    const sampleNumbers = [
        '13800138000',
        '13900139000',
        '13600136000',
        '13700137000',
        '13500135000'
    ].join('\n');
    
    document.getElementById('phoneList').value = sampleNumbers;
    
    // 显示成功消息
    showNotification('示例号码已导入，请根据实际需要修改', 'success');
}

// 清空号码列表
function clearPhoneList() {
    if (confirm('确定要清空所有号码吗？')) {
        document.getElementById('phoneList').value = '';
        showNotification('号码列表已清空', 'info');
    }
}

// 创建任务
function createTask() {
    // 收集所有表单数据
    const taskData = {
        taskName: document.getElementById('taskName').value,
        taskType: document.getElementById('taskType').value,
        assignedAgent: document.getElementById('assignedAgent').value,
        taskPriority: document.getElementById('taskPriority').value,
        taskDescription: document.getElementById('taskDescription').value,
        phoneList: document.getElementById('phoneList').value,
        maxCalls: document.getElementById('maxCalls').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        callDuration: document.getElementById('callDuration').value,
        concurrentCalls: document.getElementById('concurrentCalls').value,
        callStrategy: document.getElementById('callStrategy').value,
        retryInterval: document.getElementById('retryInterval').value,
        maxRetries: document.getElementById('maxRetries').value,
        timeSlots: getSelectedTimeSlots(),
        skipHolidays: document.getElementById('skipHolidays').checked,
        skipWeekends: document.getElementById('skipWeekends').checked,
        optimizeCallTime: document.getElementById('optimizeCallTime').checked,
        detectBusyTone: document.getElementById('detectBusyTone').checked
    };
    
    // 验证数据
    if (!validateTaskData(taskData)) {
        return;
    }
    
    // 显示创建中状态
    const createBtn = document.querySelector('.btn-success');
    const originalText = createBtn.innerHTML;
    createBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 创建中...';
    createBtn.disabled = true;
    
    // 模拟API调用
    setTimeout(() => {
        // 恢复按钮状态
        createBtn.innerHTML = originalText;
        createBtn.disabled = false;
        
        // 显示成功消息
        showNotification('任务创建成功！正在跳转到任务列表...', 'success');
        
        // 跳转到任务列表页面
        setTimeout(() => {
            window.location.href = 'tasks.html';
        }, 2000);
        
    }, 1500);
}

// 验证任务数据
function validateTaskData(data) {
    if (!data.taskName || !data.taskType || !data.assignedAgent || !data.phoneList || !data.callStrategy) {
        showNotification('请完成所有必填字段', 'error');
        return false;
    }
    
    const phoneCount = data.phoneList.split('\n').filter(line => line.trim()).length;
    if (phoneCount === 0) {
        showNotification('请输入至少一个电话号码', 'error');
        return false;
    }
    
    return true;
}

// 获取选中的时间段
function getSelectedTimeSlots() {
    const selected = [];
    document.querySelectorAll('input[name="timeSlots"]:checked').forEach(checkbox => {
        selected.push(checkbox.value);
    });
    return selected;
}

// 显示通知消息
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 获取通知图标
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// 获取通知颜色
function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        default: return '#3b82f6';
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initCreateTask);