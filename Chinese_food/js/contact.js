// 联系我们页功能
document.addEventListener('DOMContentLoaded', function() {
    // 表单验证
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#name').value.trim();
            const email = this.querySelector('#email').value.trim();
            const message = this.querySelector('#message').value.trim();
            
            if (!name) {
                alert('请输入您的姓名');
                return;
            }
            
            if (!email) {
                alert('请输入电子邮箱');
                return;
            } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
                alert('请输入有效的电子邮箱');
                return;
            }
            
            if (!message) {
                alert('请输入消息内容');
                return;
            }
            
            // 这里可以添加AJAX提交表单的逻辑
            alert('消息发送成功！我们会尽快回复您。');
            this.reset();
        });
    }
    
    // 地图交互
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('click', function() {
            // 这里可以添加打开大地图的逻辑
            alert('查看完整地图');
        });
    }
    
    // 社交链接
    const socialLinks = document.querySelectorAll('.social-icons a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.replace('fab fa-', '');
            alert(`跳转到我们的${platform}页面`);
        });
    });
    
    // 联系信息复制
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.querySelector('p').textContent;
            navigator.clipboard.writeText(text).then(() => {
                alert('已复制到剪贴板: ' + text);
            });
        });
    });
});