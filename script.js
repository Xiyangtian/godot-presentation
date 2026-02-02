document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const pageCounter = document.getElementById('page-counter');
    const progressFill = document.getElementById('progress-fill');
    const subtitle = document.querySelector('.subtitle');
    const navItems = document.querySelectorAll('.nav-item');
    
    // 当前幻灯片索引
    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    
    // 每个幻灯片中的可显示元素
    let revealedElements = [];
    
    // 初始化
    function init() {
        // 显示第一张幻灯片
        showSlide(0);
        
        // 更新导航按钮状态
        updateNavigation();
        
        // 更新页面计数器
        updatePageCounter();
        
        // 更新进度条
        updateProgressBar();
        
        // 为标题页的"点击开始"添加点击事件
        if (subtitle) {
            subtitle.addEventListener('click', function() {
                goToNextSlide();
            });
        }
        
        // 添加键盘事件监听
        document.addEventListener('keydown', handleKeyPress);
        
        // 添加鼠标点击事件监听
        document.addEventListener('click', handleMouseClick);
        
        // 添加导航按钮事件监听
        prevBtn.addEventListener('click', goToPrevSlide);
        nextBtn.addEventListener('click', goToNextSlideDirect);
        
        // 添加导航栏点击事件监听
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                goToSlide(slideIndex);
            });
        });
    }
    
    // 显示指定索引的幻灯片
    function showSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        
        // 隐藏所有幻灯片
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i < index) {
                slide.classList.add('prev');
            }
        });
        
        // 显示当前幻灯片
        slides[index].classList.add('active');
        
        // 更新导航栏高亮
        updateNavHighlight(index);
        
        // 重置当前幻灯片的显示元素状态
        resetRevealedElements(index);
        
        // 更新当前幻灯片索引
        currentSlideIndex = index;
    }
    
    // 更新导航栏高亮
    function updateNavHighlight(index) {
        navItems.forEach((item, i) => {
            item.classList.remove('active');
            if (i === index) {
                item.classList.add('active');
            }
        });
    }
    
    // 跳转到指定幻灯片
    function goToSlide(index) {
        showSlide(index);
        updateNavigation();
        updatePageCounter();
        updateProgressBar();
    }
    
    // 重置当前幻灯片的显示元素状态
    function resetRevealedElements(slideIndex) {
        const currentSlide = slides[slideIndex];
        
        // 检查当前幻灯片是否需要逐步显示
        const isRevealAll = currentSlide.hasAttribute('data-reveal-all');
        
        // 如果是直接显示所有内容的幻灯片
        if (isRevealAll) {
            // 显示所有元素
            const allElements = currentSlide.querySelectorAll('.content-item, .subsection-title, .time-block, .faq-item, .footer, .section-title');
            allElements.forEach(element => {
                element.classList.add('revealed');
            });
            revealedElements = Array.from(allElements);
            return;
        }
        
        // 否则，处理逐步显示的元素
        const elementsToReveal = currentSlide.querySelectorAll('[data-reveal]');
        
        // 重置所有元素的显示状态
        elementsToReveal.forEach(element => {
            element.classList.remove('revealed');
        });
        
        // 清空已显示元素数组
        revealedElements = [];
        
        // 如果是第一张幻灯片（标题页），不需要逐步显示
        if (slideIndex === 0) {
            return;
        }
        
        // 自动显示第一个元素（如果有）
        if (elementsToReveal.length > 0) {
            revealNextElement();
        }
    }
    
    // 显示下一个元素
    function revealNextElement() {
        const currentSlide = slides[currentSlideIndex];
        const elementsToReveal = currentSlide.querySelectorAll('[data-reveal]:not(.revealed)');
        
        if (elementsToReveal.length > 0) {
            const nextElement = elementsToReveal[0];
            nextElement.classList.add('revealed');
            revealedElements.push(nextElement);
            return true;
        }
        
        return false;
    }
    
    // 切换到下一张幻灯片
    function goToNextSlide() {
        const currentSlide = slides[currentSlideIndex];
        
        // 检查当前幻灯片是否需要逐步显示
        const isRevealAll = currentSlide.hasAttribute('data-reveal-all');
        
        // 如果是直接显示所有内容的幻灯片，直接切换到下一张
        if (isRevealAll) {
            if (currentSlideIndex < totalSlides - 1) {
                showSlide(currentSlideIndex + 1);
                updateNavigation();
                updatePageCounter();
                updateProgressBar();
            }
            return;
        }
        
        // 否则，尝试显示当前幻灯片的下一个元素
        if (revealNextElement()) {
            return;
        }
        
        // 如果当前幻灯片的所有元素都已显示，则切换到下一张幻灯片
        if (currentSlideIndex < totalSlides - 1) {
            showSlide(currentSlideIndex + 1);
            updateNavigation();
            updatePageCounter();
            updateProgressBar();
        }
    }
    
    // 直接跳转到下一张幻灯片（不显示当前页的逐步内容）
    function goToNextSlideDirect() {
        if (currentSlideIndex < totalSlides - 1) {
            showSlide(currentSlideIndex + 1);
            updateNavigation();
            updatePageCounter();
            updateProgressBar();
        }
    }
    
    // 切换到上一张幻灯片
    function goToPrevSlide() {
        if (currentSlideIndex > 0) {
            showSlide(currentSlideIndex - 1);
            updateNavigation();
            updatePageCounter();
            updateProgressBar();
        }
    }
    
    // 更新导航按钮状态
    function updateNavigation() {
        prevBtn.disabled = currentSlideIndex === 0;
        nextBtn.disabled = currentSlideIndex === totalSlides - 1;
    }
    
    // 更新页面计数器
    function updatePageCounter() {
        pageCounter.textContent = `${currentSlideIndex + 1} / ${totalSlides}`;
    }
    
    // 更新进度条
    function updateProgressBar() {
        const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // 处理键盘按键事件
    function handleKeyPress(event) {
        switch (event.key) {
            case 'ArrowRight':
            case 'PageDown':
                event.preventDefault();
                goToNextSlideDirect();  // 修改为直接跳转到下一页
                break;
            case ' ':
                event.preventDefault();
                goToNextSlide();      // 空格键保持原有逻辑，逐步显示内容
                break;
            case 'ArrowLeft':
            case 'PageUp':
                event.preventDefault();
                goToPrevSlide();
                break;
            case 'Home':
                event.preventDefault();
                showSlide(0);
                updateNavigation();
                updatePageCounter();
                updateProgressBar();
                break;
            case 'End':
                event.preventDefault();
                showSlide(totalSlides - 1);
                updateNavigation();
                updatePageCounter();
                updateProgressBar();
                break;
        }
    }
    
    // 处理鼠标点击事件
    function handleMouseClick(event) {
        // 忽略导航按钮的点击事件
        if (event.target.closest('.navigation')) {
            return;
        }
        
        // 忽略标题页"点击开始"按钮的点击事件（已单独处理）
        if (event.target.closest('.subtitle')) {
            return;
        }
        
        // 在幻灯片区域点击时，显示下一个元素或切换到下一张幻灯片
        if (event.target.closest('.slide')) {
            goToNextSlide();
        }
    }
    
    // 添加触摸滑动支持（移动设备）
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) < swipeThreshold) return;
        
        if (diff > 0) {
            // 向左滑动，下一张幻灯片
            goToNextSlide();
        } else {
            // 向右滑动，上一张幻灯片
            goToPrevSlide();
        }
    }
    
    // 全屏功能
    function toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    // 添加全屏切换快捷键
    document.addEventListener('keydown', function(event) {
        if (event.key === 'f' || event.key === 'F') {
            toggleFullScreen();
        }
    });
    
    // 初始化应用
    init();
});