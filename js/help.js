// 帮助中心页面交互逻辑

document.addEventListener('DOMContentLoaded', function() {
    // FAQ展开/收起功能
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // 关闭所有其他FAQ
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // 切换当前FAQ
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
    
    // 搜索功能
    const searchInput = document.querySelector('.search-input-large');
    const searchBtn = document.querySelector('.search-box-large .btn');
    
    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            // 模拟搜索功能
            showLoading('正在搜索...');
            setTimeout(() => {
                hideLoading();
                
                // 显示搜索结果
                const searchResults = [
                    '如何创建Agent',
                    'Agent配置优化',
                    '外呼任务设置',
                    '数据分析指南'
                ].filter(item => 
                    item.toLowerCase().includes(query.toLowerCase())
                );
                
                if (searchResults.length > 0) {
                    showSearchResults(searchResults, query);
                } else {
                    showNoResults(query);
                }
                
            }, 1000);
        }
    }
    
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // 热门搜索点击
    const popularSearches = document.querySelectorAll('.popular-searches a');
    popularSearches.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const searchText = this.textContent;
            searchInput.value = searchText;
            performSearch();
        });
    });
    
    // 分类卡片点击
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
                return; // 链接和按钮单独处理
            }
            
            const categoryTitle = this.querySelector('h3').textContent;
            alert(`查看 ${categoryTitle} 相关帮助文档`);
        });
    });
    
    // 分类查看更多按钮
    const moreButtons = document.querySelectorAll('.category-card .btn');
    moreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const categoryTitle = this.closest('.category-card').querySelector('h3').textContent;
            alert(`查看 ${categoryTitle} 的全部帮助文档`);
        });
    });
    
    // 支持联系按钮
    const supportButtons = document.querySelectorAll('.contact-method .btn');
    supportButtons.forEach(button => {
        button.addEventListener('click', function() {
            const methodType = this.closest('.contact-method').querySelector('h4').textContent;
            
            switch (methodType) {
                case '在线客服':
                    alert('正在为您连接在线客服...');
                    break;
                case '邮件支持':
                    window.location.href = 'mailto:support@aicallplatform.com';
                    break;
                case '文档中心':
                    alert('正在打开用户手册...');
                    break;
            }
        });
    });
    
    // 页面滚动效果
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const categoryCards = document.querySelectorAll('.category-card');
        
        categoryCards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (cardTop < windowHeight - 100) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
    
    // 初始触发滚动效果
    setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
    }, 100);
    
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
    
    function showSearchResults(results, query) {
        const resultsDiv = document.createElement('div');
        resultsDiv.className = 'search-results';
        
        resultsDiv.innerHTML = `
            <div class="results-header">
                <h3>搜索 "${query}" 的结果</h3>
                <span>找到 ${results.length} 条相关内容</span>
            </div>
            <div class="results-list">
                ${results.map(result => `
                    <div class="result-item">
                        <i class="fas fa-file-alt"></i>
                        <span>${result}</span>
                        <button class="btn btn-sm btn-outline">查看</button>
                    </div>
                `).join('')}
            </div>
        `;
        
        resultsDiv.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-top: 16px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            animation: slideDown 0.3s ease;
        `;
        
        // 插入到搜索框下面
        const searchSection = document.querySelector('.search-section');
        const existingResults = searchSection.querySelector('.search-results');
        if (existingResults) {
            existingResults.remove();
        }
        
        searchSection.appendChild(resultsDiv);
        
        // 为结果项添加点击事件
        const resultItems = resultsDiv.querySelectorAll('.result-item');
        resultItems.forEach(item => {
            item.addEventListener('click', function() {
                const resultText = this.querySelector('span').textContent;
                alert(`查看帮助文档：${resultText}`);
            });
        });
    }
    
    function showNoResults(query) {
        const noResultsDiv = document.createElement('div');
        noResultsDiv.className = 'no-results';
        noResultsDiv.innerHTML = `
            <div class="no-results-content">
                <i class="fas fa-search"></i>
                <h4>没有找到相关结果</h4>
                <p>请尝试使用其他关键词或联系客服获取帮助</p>
            </div>
        `;
        
        noResultsDiv.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 32px;
            margin-top: 16px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        `;
        
        const searchSection = document.querySelector('.search-section');
        const existingResults = searchSection.querySelector('.search-results, .no-results');
        if (existingResults) {
            existingResults.remove();
        }
        
        searchSection.appendChild(noResultsDiv);
    }
    
    // 添加CSS动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .search-results .results-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            padding-bottom: 12px;
            border-bottom: 1px solid #f1f5f9;
        }
        
        .search-results .results-header h3 {
            font-size: 18px;
            font-weight: 600;
            color: #1e293b;
            margin: 0;
        }
        
        .search-results .results-header span {
            color: #64748b;
            font-size: 14px;
        }
        
        .result-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border-radius: 8px;
            transition: background-color 0.3s;
            cursor: pointer;
        }
        
        .result-item:hover {
            background-color: #f8fafc;
        }
        
        .result-item i {
            color: #3b82f6;
            width: 20px;
        }
        
        .result-item span {
            flex: 1;
            color: #1e293b;
        }
        
        .no-results-content i {
            font-size: 48px;
            color: #9ca3af;
            margin-bottom: 16px;
        }
        
        .no-results-content h4 {
            font-size: 18px;
            font-weight: 600;
            color: #1e293b;
            margin-bottom: 8px;
        }
        
        .no-results-content p {
            color: #64748b;
            margin: 0;
        }
    `;
    document.head.appendChild(style);
});