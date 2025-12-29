// 地域美食页功能
document.addEventListener('DOMContentLoaded', function() {
    // 地域标签切换
    const tabBtns = document.querySelectorAll('.region-tab-btn');
    const regionContents = document.querySelectorAll('.region-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const region = this.dataset.region;
            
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
    
    // 地图热点交互
    const hotspots = document.querySelectorAll('.map-hotspots .hotspot');
    
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('click', function() {
            const region = this.dataset.region;
            const correspondingTab = document.querySelector(`.region-tab-btn[data-region="${region}"]`);
            
            if (correspondingTab) {
                correspondingTab.click();
            }
        });
    });
    
    // 菜品详情弹窗
    const dishItems = document.querySelectorAll('.region-dish');
    dishItems.forEach(item => {
        item.addEventListener('click', function() {
            const dishName = this.querySelector('h4').textContent;
            // 这里可以添加显示菜品详情的逻辑
            alert(`查看${dishName}的详细信息`);
        });
    });
});