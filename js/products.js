// 产品筛选和对比功能
document.addEventListener('DOMContentLoaded', function() {
    // 产品详情页 - 图片画廊功能
    const mainProductImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (mainProductImage && thumbnails.length > 0) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // 移除所有缩略图的active类
                thumbnails.forEach(thumb => thumb.classList.remove('active'));
                // 为当前点击的缩略图添加active类
                this.classList.add('active');
                // 切换主图片
                const newImageSrc = this.getAttribute('data-image');
                mainProductImage.src = newImageSrc;
            });
            
            // 设置第一张缩略图为默认active
            if (thumbnail === thumbnails[0]) {
                thumbnail.classList.add('active');
            }
        });
    }
    
    // 产品详情页 - 标签页切换功能
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // 移除所有按钮的active类
                tabButtons.forEach(btn => btn.classList.remove('active'));
                // 为当前点击的按钮添加active类
                this.classList.add('active');
                
                // 隐藏所有标签页内容
                tabContents.forEach(content => content.classList.remove('active'));
                
                // 显示对应的标签页内容
                const targetTab = this.getAttribute('data-tab');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
    
    // 产品筛选功能
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (filterButtons.length > 0 && productCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // 移除所有按钮的active类
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // 为当前点击的按钮添加active类
                this.classList.add('active');
                
                // 获取当前选择的分类
                const category = this.getAttribute('data-category');
                
                // 显示/隐藏相应的产品卡片
                productCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease-in-out';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // 产品对比功能
    const compareButtons = document.querySelectorAll('.btn-compare, #addToCompare');
    const compareCount = document.getElementById('compareCount');
    const compareBar = document.getElementById('compareBar');
    const clearCompareBtn = document.getElementById('clearCompare');
    const viewCompareBtn = document.getElementById('viewCompare');

    // 存储对比产品ID的数组
    let compareProducts = [];
    
    // 从localStorage获取对比产品
    if (localStorage.getItem('compareProducts')) {
        compareProducts = JSON.parse(localStorage.getItem('compareProducts'));
        updateCompareBar();
    }
    
    // 对比按钮事件监听
    if (compareButtons.length > 0) {
        compareButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                
                // 检查产品是否已在对比列表中
                const index = compareProducts.indexOf(productId);
                
                if (index === -1) {
                    // 添加到对比列表
                    compareProducts.push(productId);
                    this.classList.add('active');
                    this.textContent = '已加入对比';
                } else {
                    // 从对比列表中移除
                    compareProducts.splice(index, 1);
                    this.classList.remove('active');
                    this.textContent = '加入对比';
                }
                
                // 保存到localStorage
                localStorage.setItem('compareProducts', JSON.stringify(compareProducts));
                
                // 更新对比栏
                updateCompareBar();
            });
        });
    }
    
    // 清空对比列表
    if (clearCompareBtn) {
        clearCompareBtn.addEventListener('click', function() {
            compareProducts = [];
            localStorage.removeItem('compareProducts');
            updateCompareBar();
            
            // 重置所有对比按钮
            compareButtons.forEach(button => {
                button.classList.remove('active');
                button.textContent = '加入对比';
            });
        });
    }
    
    // 查看对比
    if (viewCompareBtn) {
        viewCompareBtn.addEventListener('click', function() {
            if (compareProducts.length > 0) {
                window.location.href = 'compare.html?ids=' + compareProducts.join(',');
            }
        });
    }
    
    // 更新对比栏
    function updateCompareBar() {
        if (compareCount) {
            compareCount.textContent = compareProducts.length;
        }
        
        if (compareBar) {
            if (compareProducts.length > 0) {
                compareBar.style.display = 'block';
            } else {
                compareBar.style.display = 'none';
            }
        }
    }
    
    // 初始化对比按钮状态
    function initCompareButtons() {
        compareButtons.forEach(button => {
            const productId = button.getAttribute('data-id');
            if (compareProducts.includes(productId)) {
                button.classList.add('active');
                button.textContent = '已加入对比';
            }
        });
    }
    
    // 页面加载时初始化
    initCompareButtons();
    updateCompareBar();
    
    // 返回顶部功能
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
