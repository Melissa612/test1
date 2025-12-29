// 菜谱大全页功能
document.addEventListener('DOMContentLoaded', function() {
    // 搜索功能
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const recipeCards = document.querySelectorAll('.recipe-card');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = searchInput.value.toLowerCase();
            
            recipeCards.forEach(card => {
                const title = card.querySelector('.recipe-title').textContent.toLowerCase();
                const description = card.querySelector('.recipe-description').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // 筛选功能
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.textContent;
            
            recipeCards.forEach(card => {
                if (filter === '全部') {
                    card.style.display = 'block';
                } else {
                    const tags = card.dataset.tags.toLowerCase();
                    if (tags.includes(filter.toLowerCase())) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
    
    // 分页功能
    const pageBtns = document.querySelectorAll('.page-btn');
    
    pageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            pageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 这里可以添加AJAX加载更多内容的逻辑
            alert('第' + this.textContent + '页内容加载中...');
        });
    });
    
    // 查看菜谱按钮
    const viewRecipeBtns = document.querySelectorAll('.view-recipe-btn');
    viewRecipeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // 这里可以添加跳转或模态框显示详情
            window.location.href = 'recipe-detail.html';
        });
    });
});