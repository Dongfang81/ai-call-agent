// 登录页面JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // 表单验证
    function validateForm() {
        let isValid = true;
        
        // 清除之前的错误状态
        usernameInput.classList.remove('error');
        passwordInput.classList.remove('error');
        
        // 验证用户名
        if (!usernameInput.value.trim()) {
            usernameInput.classList.add('error');
            showError('请输入邮箱或手机号');
            isValid = false;
        }
        
        // 验证密码
        if (!passwordInput.value.trim()) {
            passwordInput.classList.add('error');
            showError('请输入密码');
            isValid = false;
        }
        
        return isValid;
    }
    
    // 显示错误提示
    function showError(message) {
        // 移除之前的错误提示
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // 创建新的错误提示
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: #fee2e2;
            border: 1px solid #fecaca;
            color: #dc2626;
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 16px;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
        `;
        
        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            ${message}
        `;
        
        // 插入到表单顶部
        const formHeader = document.querySelector('.form-header');
        formHeader.parentNode.insertBefore(errorDiv, formHeader.nextSibling);
        
        // 3秒后自动消失
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }
    
    // 模拟登录成功
    function simulateLogin() {
        const loginBtn = loginForm.querySelector('.login-btn');
        const originalText = loginBtn.innerHTML;
        
        // 显示加载状态
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 登录中...';
        loginBtn.disabled = true;
        
        // 模拟API调用延迟
        setTimeout(() => {
            // 保存登录状态
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('username', usernameInput.value);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('username');
            }
            
            // 跳转到仪表盘
            window.location.href = 'dashboard.html';
        }, 1500);
    }
    
    // 表单提交事件
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            simulateLogin();
        }
    });
    
    // 输入框实时验证
    usernameInput.addEventListener('input', function() {
        if (this.value.trim()) {
            this.classList.remove('error');
        }
    });
    
    passwordInput.addEventListener('input', function() {
        if (this.value.trim()) {
            this.classList.remove('error');
        }
    });
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !loginForm.querySelector('.login-btn').disabled) {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
    
    // 检查记住密码状态
    if (localStorage.getItem('rememberMe') === 'true') {
        rememberMeCheckbox.checked = true;
        const savedUsername = localStorage.getItem('username');
        if (savedUsername) {
            usernameInput.value = savedUsername;
            passwordInput.focus();
        }
    }
    
    // 表单输入提示动画
    const inputs = document.querySelectorAll('input[type="text"], input[type="password"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    // 显示版本信息交互
    const versionSpans = document.querySelectorAll('.version-info span');
    versionSpans.forEach(span => {
        span.addEventListener('click', function() {
            const version = this.textContent;
            showError(`您选择了 ${version}，请购买相应版本后使用`);
        });
    });
});