// 菜谱详情页功能
document.addEventListener('DOMContentLoaded', function() {
    // 评分功能
    const stars = document.querySelectorAll('.rating-input i');
    const ratingValue = document.getElementById('rating-value');
    
    if (stars.length > 0) {
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = parseInt(this.dataset.rating);
                ratingValue.value = rating;
                
                stars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.add('fas');
                        s.classList.remove('far');
                    } else {
                        s.classList.add('far');
                        s.classList.remove('fas');
                    }
                });
            });
            
            star.addEventListener('mouseover', function() {
                const rating = parseInt(this.dataset.rating);
                
                stars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.add('fas');
                        s.classList.remove('far');
                    }
                });
            });
            
            star.addEventListener('mouseout', function() {
                const currentRating = parseInt(ratingValue.value);
                
                stars.forEach((s, index) => {
                    if (index >= currentRating) {
                        s.classList.add('far');
                        s.classList.remove('fas');
                    }
                });
            });
        });
    }
    
    // 评论提交
    const commentForm = document.querySelector('.comment-form');
    
    if (commentForm) {
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rating = ratingValue.value;
            const comment = this.querySelector('.comment-textarea').value.trim();
            
            if (rating === '0') {
                alert('请先评分');
                return;
            }
            
            if (!comment) {
                alert('请输入评论内容');
                return;
            }
            
            // 这里可以添加AJAX提交评论的逻辑
            alert('评论提交成功！');
            this.reset();
            
            stars.forEach(s => {
                s.classList.add('far');
                s.classList.remove('fas');
            });
            ratingValue.value = '0';
            
            // 模拟添加新评论到列表
            const commentList = document.querySelector('.comment-list');
            if (commentList) {
                const newComment = document.createElement('div');
                newComment.className = 'comment-item';
                newComment.innerHTML = `
                    <div class="comment-user">
                        <img src="images/users/user-default.jpg" alt="用户头像">
                        <span class="user-name">新用户</span>
                        <div class="rating">
                            ${'<i class="fas fa-star"></i>'.repeat(rating)}
                            ${'<i class="far fa-star"></i>'.repeat(5 - rating)}
                            <span>${rating}.0</span>
                        </div>
                    </div>
                    <p class="comment-text">${comment}</p>
                    <span class="comment-date">刚刚</span>
                `;
                commentList.prepend(newComment);
            }
        });
    }
    
    // 收藏按钮
    const favoriteBtn = document.querySelector('.favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                alert('已收藏该菜谱');
            } else {
                alert('已取消收藏');
            }
        });
    }
});