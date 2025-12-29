// 美食文化页功能
document.addEventListener('DOMContentLoaded', function() {
    // 文化卡片动画
    const cultureCards = document.querySelectorAll('.culture-card');
    
    cultureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.querySelector('.culture-image-card img').style.transform = 'scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.querySelector('.culture-image-card img').style.transform = 'scale(1)';
        });
    });
    
    // 文章阅读更多
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // 这里可以添加加载更多内容的逻辑
            alert('功能开发中');
        });
    });
    
    // 文化时间轴
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        timelineItems.forEach(item => {
            item.addEventListener('click', function() {
                timelineItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
                
                const period = this.dataset.period;
                const content = document.querySelector(`.timeline-content[data-period="${period}"]`);
                
                document.querySelectorAll('.timeline-content').forEach(c => {
                    c.classList.remove('active');
                });
                
                if (content) {
                    content.classList.add('active');
                }
            });
        });
    }
});