/* ============================================================
   云帆科技 - 企业官网模板  |  交互脚本
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ==================== DOM 元素 ====================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const contactForm = document.getElementById('contactForm');

    // ==================== 导航栏：滚动效果 ====================
    function updateNavbar() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNavbar);
    updateNavbar(); // 初始检查

    // ==================== 移动端汉堡菜单 ====================
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active')
            ? 'hidden' : '';
    });

    // 点击菜单项后关闭
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ==================== 导航链接：滚动高亮 ====================
    const sections = [];
    navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
            var target = document.querySelector(href);
            if (target) {
                sections.push({ link: link, target: target, id: href });
            }
        }
    });

    function highlightNav() {
        var scrollPos = window.scrollY + 100;
        var currentId = '';
        sections.forEach(function (s) {
            if (s.target.offsetTop <= scrollPos) {
                currentId = s.id;
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentId) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightNav);
    highlightNav();

    // ==================== 回到顶部按钮 ====================
    function toggleBackToTop() {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', toggleBackToTop);
    toggleBackToTop();

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== 数字滚动动画 ====================
    function animateCounters() {
        var counters = document.querySelectorAll('.counter');
        counters.forEach(function (counter) {
            if (counter.dataset.animated) return; // 已经动画过了
            var target = parseInt(counter.dataset.target, 10);
            if (isNaN(target)) return;
            var duration = 2000;
            var startTime = null;
            var startVal = 0;

            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                // easeOutExpo
                var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                var current = Math.floor(startVal + (target - startVal) * eased);
                counter.textContent = current;
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    counter.textContent = target;
                }
            }
            counter.dataset.animated = 'true';
            requestAnimationFrame(step);
        });
    }

    // IntersectionObserver: 当 stats 区域进入视口时触发
    var statsSection = document.querySelector('.stats');
    if (statsSection && 'IntersectionObserver' in window) {
        var statsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    } else {
        // 降级方案：直接触发
        animateCounters();
    }

    // Hero 区域的数字也单独触发
    var heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        var heroObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var heroCounters = entry.target.querySelectorAll('.hero-stat-num');
                    heroCounters.forEach(function (hc) {
                        if (hc.dataset.animated) return;
                        var target = parseInt(hc.dataset.target, 10);
                        if (isNaN(target)) return;
                        var duration = 2000;
                        var startTime = null;
                        function step(timestamp) {
                            if (!startTime) startTime = timestamp;
                            var progress = Math.min((timestamp - startTime) / duration, 1);
                            var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                            hc.textContent = Math.floor(eased * target);
                            if (progress < 1) {
                                requestAnimationFrame(step);
                            } else {
                                hc.textContent = target;
                            }
                        }
                        hc.dataset.animated = 'true';
                        requestAnimationFrame(step);
                    });
                    heroObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        heroObserver.observe(heroStats);
    }

    // ==================== 客户评价轮播 ====================
    var track = document.getElementById('testimonialTrack');
    var dots = document.querySelectorAll('#testimonialDots .dot');
    var currentSlide = 0;
    var totalSlides = dots.length;
    var slideInterval;

    function goToSlide(index) {
        currentSlide = index;
        track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
        dots.forEach(function (dot, i) {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            var idx = parseInt(this.dataset.index, 10);
            goToSlide(idx);
            resetAutoSlide();
        });
    });

    function nextSlide() {
        goToSlide((currentSlide + 1) % totalSlides);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }
    slideInterval = setInterval(nextSlide, 5000);

    // 触摸滑动支持
    var touchStartX = 0;
    var touchEndX = 0;
    var sliderEl = document.getElementById('testimonialSlider');
    if (sliderEl) {
        sliderEl.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        sliderEl.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    // 左滑 → 下一张
                    goToSlide((currentSlide + 1) % totalSlides);
                } else {
                    // 右滑 → 上一张
                    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
                }
                resetAutoSlide();
            }
        }, { passive: true });
    }

    // ==================== 案例筛选 ====================
    var filterBtns = document.querySelectorAll('.filter-btn');
    var portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // 切换 active
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');

            var filter = this.dataset.filter;

            portfolioItems.forEach(function (item) {
                var category = item.dataset.category;
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    // 小动画
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(function () {
                        item.style.transition = 'all 0.3s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ==================== 联系表单提交 ====================
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // 简单验证
        var name = document.getElementById('name').value.trim();
        var phone = document.getElementById('phone').value.trim();
        var type = document.getElementById('type').value;
        var message = document.getElementById('message').value.trim();

        if (!name || !phone || !type || !message) {
            showFormMessage('请填写所有必填项（带 * 的字段）', 'error');
            return;
        }

        if (!/^1[3-9]\d{9}$/.test(phone)) {
            showFormMessage('请输入正确的手机号码', 'error');
            return;
        }

        // 模拟提交
        var submitBtn = contactForm.querySelector('button[type="submit"]');
        var originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 提交中...';
        submitBtn.disabled = true;

        setTimeout(function () {
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> 提交成功！';
            submitBtn.style.background = '#10b981';
            submitBtn.style.borderColor = '#10b981';

            showFormMessage('感谢你的咨询！我们会在24小时内与你联系，请保持手机畅通。', 'success');

            // 重置表单
            setTimeout(function () {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
                var msgEl = document.querySelector('.form-message');
                if (msgEl) msgEl.remove();
            }, 3000);
        }, 1500);
    });

    function showFormMessage(text, type) {
        // 移除旧消息
        var oldMsg = document.querySelector('.form-message');
        if (oldMsg) oldMsg.remove();

        var msgEl = document.createElement('div');
        msgEl.className = 'form-message form-message--' + type;
        msgEl.textContent = text;
        msgEl.style.cssText =
            'margin-top:12px;padding:12px 16px;border-radius:6px;font-size:14px;font-weight:500;' +
            (type === 'success'
                ? 'background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;'
                : 'background:#fef2f2;color:#991b1b;border:1px solid #fecaca;');

        contactForm.appendChild(msgEl);
    }

    // ==================== 平滑滚动 ====================
    // 为所有以 # 开头的内部链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = 80; // navbar 高度
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    // ==================== 滚动渐入动画 ====================
    var fadeEls = document.querySelectorAll(
        '.feature-card, .service-card, .portfolio-item, .contact-info-card'
    );

    if ('IntersectionObserver' in window) {
        var fadeObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        fadeEls.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            fadeObserver.observe(el);
        });
    }

}); // END DOMContentLoaded
