// 轮播图功能
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    let slideInterval;
    
    // 初始化轮播图
    function initSlider() {
        if (slides.length === 0) return;
        
        slides[0].classList.add('active');
        if (dots.length > 0) dots[0].classList.add('active');
        
        // 设置自动轮播
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // 切换到下一张
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // 切换到上一张
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // 跳转到指定幻灯片
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        if (dots.length > 0) dots[currentSlide].classList.remove('active');
        
        currentSlide = (n + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        if (dots.length > 0) dots[currentSlide].classList.add('active');
    }
    
    // 事件监听
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            clearInterval(slideInterval);
            prevSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            clearInterval(slideInterval);
            nextSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // 点指示器点击事件
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                clearInterval(slideInterval);
                goToSlide(index);
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
    }
    
    // 初始化
    initSlider();
    
    // 鼠标悬停暂停轮播
    slider.addEventListener('mouseenter', function() {
        clearInterval(slideInterval);
    });
    
    slider.addEventListener('mouseleave', function() {
        slideInterval = setInterval(nextSlide, 5000);
    });
});