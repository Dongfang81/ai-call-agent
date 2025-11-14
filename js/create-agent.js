// Agent创建向导JavaScript

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializeWizard();
    initializeFormHandlers();
    initializeEventListeners();
    generateAgentId();
});

// 初始化向导
function initializeWizard() {
    updateStepNavigation();
    updateSummary();
}

// 初始化表单处理程序
function initializeFormHandlers() {
    // 基本信息表单验证
    document.getElementById('agentName').addEventListener('input', function() {
        validateField(this, 'agentName');
        updateSummary();
    });
    
    document.getElementById('agentType').addEventListener('change', function() {
        validateField(this, 'agentType');
        updateSummary();
    });
    
    document.getElementById('agentIndustry').addEventListener('change', function() {
        validateField(this, 'agentIndustry');
        updateSummary();
    });
    
    // 头像选择
    document.querySelectorAll('input[name="avatarStyle"]').forEach(radio => {
        radio.addEventListener('change', updateAvatarPreview);
    });
    
    // 沟通风格选择
    document.querySelectorAll('input[name="communicationStyle"]').forEach(radio => {
        radio.addEventListener('change', updateSummary);
    });
    
    // 智能程度选择
    document.querySelectorAll('input[name="intelligenceLevel"]').forEach(radio => {
        radio.addEventListener('change', updateSummary);
    });
    
    // 声音预设选择
    document.querySelectorAll('input[name="voicePreset"]').forEach(radio => {
        radio.addEventListener('change', updateSummary);
    });
    
    // 滑块变化监听
    document.querySelectorAll('input[type="range"]').forEach(slider => {
        slider.addEventListener('input', updateSummary);
    });
}

// 初始化事件监听器
function initializeEventListeners() {
    // 下一步按钮
    document.getElementById('nextBtn').addEventListener('click', nextStep);
    
    // 上一步按钮
    document.getElementById('prevBtn').addEventListener('click', prevStep);
    
    // 完成按钮
    document.getElementById('finishBtn').addEventListener('click', finishWizard);
    
    // 取消按钮
    document.getElementById('cancelBtn').addEventListener('click', cancelWizard);
    
    // 标签页切换
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            switchTab(this.getAttribute('data-tab'));
        });
    });
    
    // 知识库标签切换
    document.querySelectorAll('.knowledge-btn').forEach(button => {
        button.addEventListener('click', function() {
            switchKnowledgeTab(this.getAttribute('data-type'));
        });
    });
    
    // 播放声音按钮
    document.querySelectorAll('.play-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            playVoicePreview(this);
        });
    });
}

// 生成Agent ID
function generateAgentId() {
    const timestamp = new Date().getTime().toString().slice(-6);
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    const agentId = `A${timestamp}${random}`;
    document.getElementById('agentId').value = agentId;
}

// 验证字段
function validateField(field, fieldId) {
    const value = field.value.trim();
    const errorDiv = document.getElementById(`${fieldId}Error`);
    
    // 移除现有的错误信息
    if (errorDiv) {
        errorDiv.remove();
    }
    
    // 清除错误样式
    field.classList.remove('error');
    
    // 必填字段验证
    if (field.required && !value) {
        showFieldError(field, '此字段为必填项');
        return false;
    }
    
    // 特定字段验证
    switch(fieldId) {
        case 'agentName':
            if (value.length < 2) {
                showFieldError(field, 'Agent名称至少需要2个字符');
                return false;
            }
            if (value.length > 50) {
                showFieldError(field, 'Agent名称不能超过50个字符');
                return false;
            }
            break;
            
        case 'agentDescription':
            if (value.length > 200) {
                showFieldError(field, '描述不能超过200个字符');
                return false;
            }
            break;
    }
    
    return true;
}

// 显示字段错误
function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.id = `${field.id}Error`;
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'color: #ef4444; font-size: 12px; margin-top: 4px;';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// 下一步
function nextStep() {
    const currentStep = getCurrentStep();
    
    // 验证当前步骤
    if (!validateStep(currentStep)) {
        return;
    }
    
    // 切换到下一步
    if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
        updateStepNavigation();
        updateSummary();
    }
}

// 上一步
function prevStep() {
    const currentStep = getCurrentStep();
    
    if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
        updateStepNavigation();
        updateSummary();
    }
}

// 验证步骤
function validateStep(step) {
    let isValid = true;
    
    switch(step) {
        case 1:
            // 验证基本信息
            const requiredFields = ['agentName', 'agentType', 'agentIndustry'];
            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!validateField(field, fieldId)) {
                    isValid = false;
                }
            });
            break;
            
        case 2:
            // 验证个性配置
            const styleSelected = document.querySelector('input[name="communicationStyle"]:checked');
            const intelligenceSelected = document.querySelector('input[name="intelligenceLevel"]:checked');
            
            if (!styleSelected) {
                showNotification('请选择沟通风格', 'error');
                isValid = false;
            }
            
            if (!intelligenceSelected) {
                showNotification('请选择智能程度', 'error');
                isValid = false;
            }
            break;
            
        case 3:
            // 验证声音配置
            const voiceSelected = document.querySelector('input[name="voicePreset"]:checked');
            if (!voiceSelected) {
                showNotification('请选择声音类型', 'error');
                isValid = false;
            }
            break;
    }
    
    return isValid;
}

// 获取当前步骤
function getCurrentStep() {
    const activePanel = document.querySelector('.step-panel.active');
    return parseInt(activePanel.id.split('-')[1]);
}

// 设置当前步骤
function setCurrentStep(step) {
    // 隐藏所有步骤面板
    document.querySelectorAll('.step-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // 显示当前步骤面板
    document.getElementById(`step-${step}`).classList.add('active');
    
    // 更新步骤指示器
    document.querySelectorAll('.step-item').forEach((item, index) => {
        if (index + 1 < step) {
            item.classList.remove('active');
            item.classList.add('completed');
        } else if (index + 1 === step) {
            item.classList.add('active');
            item.classList.remove('completed');
        } else {
            item.classList.remove('active', 'completed');
        }
    });
}

// 更新步骤导航
function updateStepNavigation() {
    const currentStep = getCurrentStep();
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const finishBtn = document.getElementById('finishBtn');
    const currentStepSpan = document.getElementById('currentStep');
    
    // 更新步骤显示
    currentStepSpan.textContent = currentStep;
    
    // 更新按钮状态
    prevBtn.disabled = currentStep === 1;
    
    if (currentStep === 5) {
        nextBtn.style.display = 'none';
        finishBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        finishBtn.style.display = 'none';
    }
}

// 切换标签页
function switchTab(tabId) {
    // 更新按钮状态
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    // 更新内容显示
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
}

// 切换知识库标签
function switchKnowledgeTab(tabType) {
    // 更新按钮状态
    document.querySelectorAll('.knowledge-btn').forEach(button => {
        button.classList.remove('active');
    });
    document.querySelector(`[data-type="${tabType}"]`).classList.add('active');
    
    // 更新内容显示
    document.querySelectorAll('.knowledge-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabType).classList.add('active');
}

// 更新头像预览
function updateAvatarPreview() {
    const selectedStyle = document.querySelector('input[name="avatarStyle"]:checked').value;
    const avatarImage = document.querySelector('.avatar-image');
    const avatarName = document.querySelector('.avatar-name');
    const agentName = document.getElementById('agentName').value || '张经理';
    
    // 根据选择的风格更新头像显示
    avatarName.textContent = agentName;
    
    switch(selectedStyle) {
        case 'professional':
            avatarImage.textContent = agentName.charAt(0);
            document.querySelector('.avatar-role').textContent = '销售顾问';
            break;
        case 'friendly':
            avatarImage.textContent = agentName.charAt(0);
            document.querySelector('.avatar-role').textContent = '客服专员';
            break;
        case 'custom':
            avatarImage.textContent = agentName.charAt(0);
            document.querySelector('.avatar-role').textContent = '自定义形象';
            break;
    }
}

// 播放声音预览
function playVoicePreview(button) {
    // 模拟播放声音
    button.innerHTML = '<i class="fas fa-pause"></i>';
    button.style.backgroundColor = '#10b981';
    
    // 模拟播放效果
    const waveBars = button.nextElementSibling.querySelectorAll('.wave-bar');
    waveBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.background = '#3b82f6';
            bar.style.height = `${Math.random() * 25 + 5}px`;
        }, index * 200);
    });
    
    // 3秒后恢复
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-play"></i>';
        button.style.backgroundColor = '#3b82f6';
        waveBars.forEach(bar => {
            bar.style.background = '#d1d5db';
        });
    }, 3000);
}

// 更新配置总览
function updateSummary() {
    const currentStep = getCurrentStep();
    
    // 基本信息
    document.getElementById('summaryName').textContent = 
        document.getElementById('agentName').value || '-';
    
    const agentType = document.getElementById('agentType');
    document.getElementById('summaryType').textContent = 
        agentType.options[agentType.selectedIndex].text || '-';
    
    const agentIndustry = document.getElementById('agentIndustry');
    document.getElementById('summaryIndustry').textContent = 
        agentIndustry.options[agentIndustry.selectedIndex].text || '-';
    
    // 个性配置
    const styleSelected = document.querySelector('input[name="communicationStyle"]:checked');
    if (styleSelected) {
        const styleCard = styleSelected.nextElementSibling;
        document.getElementById('summaryStyle').textContent = 
            styleCard.querySelector('.style-title').textContent;
    }
    
    const intelligenceSelected = document.querySelector('input[name="intelligenceLevel"]:checked');
    if (intelligenceSelected) {
        const intelligenceCard = intelligenceSelected.nextElementSibling;
        document.getElementById('summaryIntelligence').textContent = 
            intelligenceCard.querySelector('.intelligence-title').textContent;
    }
    
    // 情感表达级别
    const emotionSlider = document.getElementById('emotionalExpression');
    const emotionValue = emotionSlider ? emotionSlider.value : '6';
    let emotionText = '适中';
    if (emotionValue < 4) emotionText = '克制';
    if (emotionValue > 7) emotionText = '丰富';
    document.getElementById('summaryEmotion').textContent = emotionText;
    
    // 声音配置
    const voiceSelected = document.querySelector('input[name="voicePreset"]:checked');
    if (voiceSelected) {
        const voiceCard = voiceSelected.nextElementSibling;
        document.getElementById('summaryVoice').textContent = 
            voiceCard.querySelector('.voice-name').textContent;
    }
    
    // 语速和音调
    const speedSlider = document.getElementById('voiceSpeed');
    const pitchSlider = document.getElementById('voicePitch');
    
    if (speedSlider) {
        const speedValue = speedSlider.value;
        let speedText = '正常';
        if (speedValue < 0.8) speedText = '慢';
        if (speedValue > 1.2) speedText = '快';
        document.getElementById('summarySpeed').textContent = speedText;
    }
    
    if (pitchSlider) {
        const pitchValue = pitchSlider.value;
        let pitchText = '正常';
        if (pitchValue < 0.8) pitchText = '低沉';
        if (pitchValue > 1.2) pitchText = '高亢';
        document.getElementById('summaryPitch').textContent = pitchText;
    }
}

// 完成向导
function finishWizard() {
    // 验证所有步骤
    if (!validateStep(5)) {
        return;
    }
    
    // 收集配置数据
    const configData = collectConfigurationData();
    
    // 显示加载状态
    const finishBtn = document.getElementById('finishBtn');
    const originalText = finishBtn.innerHTML;
    finishBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 创建中...';
    finishBtn.disabled = true;
    
    // 模拟创建过程
    setTimeout(() => {
        // 创建成功
        showNotification('AI Agent创建成功！', 'success');
        
        // 跳转到Agent管理页面
        setTimeout(() => {
            window.location.href = 'agents.html';
        }, 2000);
        
    }, 3000);
}

// 收集配置数据
function collectConfigurationData() {
    return {
        basicInfo: {
            name: document.getElementById('agentName').value,
            type: document.getElementById('agentType').value,
            industry: document.getElementById('agentIndustry').value,
            description: document.getElementById('agentDescription').value,
            avatarStyle: document.querySelector('input[name="avatarStyle"]:checked').value
        },
        personality: {
            communicationStyle: document.querySelector('input[name="communicationStyle"]:checked').value,
            intelligenceLevel: document.querySelector('input[name="intelligenceLevel"]:checked').value,
            languageActivity: document.getElementById('languageActivity').value,
            emotionalExpression: document.getElementById('emotionalExpression').value,
            professionalism: document.getElementById('professionalism').value,
            humor: document.getElementById('humor').value
        },
        voice: {
            preset: document.querySelector('input[name="voicePreset"]:checked').value,
            speed: document.getElementById('voiceSpeed') ? document.getElementById('voiceSpeed').value : '1',
            pitch: document.getElementById('voicePitch') ? document.getElementById('voicePitch').value : '1'
        },
        knowledge: {
            documents: 0,
            qa: 0,
            knowledge: 0
        },
        finalConfig: {
            autoTrain: document.getElementById('autoTrain').checked,
            sendNotification: document.getElementById('sendNotification').checked,
            addToFavorite: document.getElementById('addToFavorite').checked
        }
    };
}

// 取消向导
function cancelWizard() {
    if (confirm('确定要取消创建AI Agent吗？所有未保存的配置将会丢失。')) {
        window.location.href = 'agents.html';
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
    
    .error {
        border-color: #ef4444 !important;
    }
    
    .error-message {
        color: #ef4444;
        font-size: 12px;
        margin-top: 4px;
    }
`;
document.head.appendChild(style);