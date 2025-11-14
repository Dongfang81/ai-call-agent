// 系统设置页面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // 设置菜单切换
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.settings-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            
            // 移除所有激活状态
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // 添加当前激活状态
            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
    
    // 保存设置功能
    const saveBtn = document.getElementById('saveSettings');
    saveBtn.addEventListener('click', function() {
        // 收集所有设置数据
        const settings = {
            general: {
                systemName: document.getElementById('systemName').value,
                systemLanguage: document.getElementById('systemLanguage').value,
                timezone: document.getElementById('timezone').value,
                dateFormat: document.getElementById('dateFormat').value,
                autoSave: document.getElementById('autoSave').checked,
                notifications: document.getElementById('notifications').checked
            },
            security: {
                passwordPolicy: document.getElementById('passwordPolicy').value,
                sessionTimeout: document.getElementById('sessionTimeout').value,
                twoFactorAuth: document.getElementById('twoFactorAuth').checked,
                ipWhitelist: document.getElementById('ipWhitelist').checked,
                loginAttempts: document.getElementById('loginAttempts').value
            },
            api: {
                apiRateLimit: document.getElementById('apiRateLimit').value,
                apiLogging: document.getElementById('apiLogging').checked
            },
            backup: {
                autoBackup: document.getElementById('autoBackup').checked,
                backupFrequency: document.getElementById('backupFrequency').value,
                backupRetention: document.getElementById('backupRetention').value
            }
        };
        
        // 模拟保存到服务器
        showLoading('正在保存设置...');
        setTimeout(() => {
            hideLoading();
            showSuccess('设置保存成功！');
            
            // 在实际应用中，这里会发送到服务器
            console.log('保存的设置:', settings);
            
        }, 1000);
    });
    
    // API密钥显示/隐藏切换
    const apiKeyValue = document.querySelector('.api-key-value code');
    const showBtn = document.querySelector('.api-key-value .btn:first-child');
    const regenerateBtn = document.querySelector('.api-key-value .btn:last-child');
    
    let isKeyVisible = false;
    const originalKey = 'api_key_placeholder_secure_use_real_key_in_production';
    const hiddenKey = '••••••••••••••••••••••••••••••';
    
    showBtn.addEventListener('click', function() {
        isKeyVisible = !isKeyVisible;
        apiKeyValue.textContent = isKeyVisible ? originalKey : hiddenKey;
        showBtn.textContent = isKeyVisible ? '隐藏' : '显示';
    });
    
    regenerateBtn.addEventListener('click', function() {
        if (confirm('确定要重新生成API密钥吗？旧的密钥将立即失效。')) {
            showLoading('正在重新生成API密钥...');
            setTimeout(() => {
                hideLoading();
                showSuccess('API密钥已重新生成！');
                
                // 重置显示状态
                isKeyVisible = false;
                apiKeyValue.textContent = hiddenKey;
                showBtn.textContent = '显示';
                
                // 更新最后使用时间
                document.querySelector('.api-key-info span:last-child').textContent = 
                    '最后使用：' + new Date().toLocaleDateString('zh-CN');
                    
            }, 1500);
        }
    });
    
    // 备份操作
    const backupBtn = document.querySelector('.backup-actions .btn-primary');
    const restoreBtn = document.querySelector('.backup-actions .btn-outline:first-child');
    const cleanupBtn = document.querySelector('.backup-actions .btn-outline:last-child');
    
    backupBtn.addEventListener('click', function() {
        showLoading('正在备份数据...');
        setTimeout(() => {
            hideLoading();
            showSuccess('数据备份完成！');
            
            // 更新备份信息
            document.querySelector('.backup-stat:nth-child(3) .stat-value').textContent = 
                new Date().toLocaleDateString('zh-CN');
                
        }, 2000);
    });
    
    restoreBtn.addEventListener('click', function() {
        alert('数据恢复功能需要选择备份文件进行操作');
    });
    
    cleanupBtn.addEventListener('click', function() {
        if (confirm('确定要清理30天前的备份文件吗？此操作不可恢复。')) {
            showLoading('正在清理旧备份...');
            setTimeout(() => {
                hideLoading();
                showSuccess('备份文件清理完成！');
            }, 1500);
        }
    });
    
    // 用户管理操作
    const editButtons = document.querySelectorAll('.user-actions .btn:first-child');
    const resetButtons = document.querySelectorAll('.user-actions .btn:last-child');
    
    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const userName = this.closest('.user-card').querySelector('.user-name').textContent;
            alert(`编辑用户：${userName}`);
        });
    });
    
    resetButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const userName = this.closest('.user-card').querySelector('.user-name').textContent;
            if (confirm(`确定要重置用户 ${userName} 的密码吗？`)) {
                showLoading('正在重置密码...');
                setTimeout(() => {
                    hideLoading();
                    showSuccess(`用户 ${userName} 的密码已重置！`);
                }, 1500);
            }
        });
    });
    
    // 辅助函数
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
    
    function showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.remove();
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
        
        .success-content {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .loading-spinner {
            text-align: center;
            background: white;
            padding: 32px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .loading-spinner i {
            font-size: 32px;
            margin-bottom: 16px;
            color: #3b82f6;
        }
    `;
    document.head.appendChild(style);
});