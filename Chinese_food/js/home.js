// 首页功能
document.addEventListener('DOMContentLoaded', function() {
    // 地域标签切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    const regionContents = document.querySelectorAll('.region-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const region = this.getAttribute('data-region');
            
            // 更新按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 更新内容显示
            regionContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === region) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // 快速查看按钮
    const quickViewBtns = document.querySelectorAll('.quick-view');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // 这里可以添加模态框显示菜谱详情
            alert('快速查看功能开发中');
        });
    });
    
    // 订阅表单
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value.trim();
            
            if (!email) {
                alert('请输入电子邮箱');
                return;
            }
            
            if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
                alert('请输入有效的电子邮箱');
                return;
            }
            
            alert('订阅成功！感谢您的订阅');
            this.reset();
        });
    }
});