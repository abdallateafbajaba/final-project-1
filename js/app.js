(function ($) {
    'use strict';

    document.documentElement.classList.add('js-reveal-enabled');
    const root = document.documentElement;
    const $body = $('body');
    const $themeToggle = $('#themeToggle');
    const $themeIcon = $('#themeIcon');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Theme: persist the visitor's choice locally.
    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        const isDark = theme === 'dark';
        $themeIcon.toggleClass('bi-moon-stars', !isDark).toggleClass('bi-sun', isDark);
        $themeToggle.attr('aria-label', isDark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن');
        $('meta[name="theme-color"]').attr('content', isDark ? '#0b1020' : '#f7f9fc');
    }

    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('abdullatif-portfolio-theme') || 'light';
    } catch (error) {
        savedTheme = 'light';
    }
    applyTheme(savedTheme);

    $themeToggle.on('click', function () {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        try {
            localStorage.setItem('abdullatif-portfolio-theme', nextTheme);
        } catch (error) { /* storage may be unavailable */
        }
    });

    // Reveal content when it enters the viewport.
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {threshold: 0.12, rootMargin: '0px 0px -35px 0px'});
        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    // Animate the factual counters once the hero statistics enter view.
    const factNumbers = document.querySelectorAll('.fact-number[data-count]');

    function animateCounter(element) {
        const target = Number(element.dataset.count);
        if (!Number.isFinite(target)) return;
        if (prefersReducedMotion) {
            element.textContent = String(target);
            return;
        }
        const duration = 850;
        const start = performance.now();
        element.textContent = '0';

        function tick(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = String(Math.round(target * eased));
            if (progress < 1) window.requestAnimationFrame(tick);
            else element.textContent = String(target);
        }

        window.requestAnimationFrame(tick);
    }

    const factsContainer = document.querySelector('.hero-facts');
    if (factsContainer && 'IntersectionObserver' in window && !prefersReducedMotion) {
        const factsObserver = new IntersectionObserver((entries, observer) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                factNumbers.forEach(animateCounter);
                observer.disconnect();
            }
        }, {threshold: 0.45});
        factsObserver.observe(factsContainer);
    }

    // Project catalogue and Bootstrap modal.
    const projectDetails = {
        diabetes: {
            title: 'نموذج التنبؤ باحتمالية الإصابة بالسكري',
            image: 'assets/project-diabetes.webp',
            alt: 'واجهة نظام التنبؤ باحتمالية الإصابة بالسكري',
            description: 'مشروع في مجال Machine Learning يهدف إلى تقدير احتمالية الإصابة بمرض السكري بالاعتماد على بيانات الفحوصات والمؤشرات الصحية.',
            idea: 'تم بناء النموذج باستخدام خوارزمية Decision Tree. يعتمد التنبؤ على مجموعة من المدخلات الطبية، ومنها Glucose وInsulin وBMI، لتقديم نتيجة مساعدة مبنية على البيانات. النموذج تعليمي ولا يُعد بديلًا عن التشخيص الطبي المتخصص.',
            technologies: ['Decision Tree', 'Machine Learning', 'Glucose', 'Insulin', 'BMI']
        },
        gru: {
            title: 'التنبؤ باستهلاك الطاقة في منزل ذكي',
            image: 'assets/project-gru.webp',
            alt: 'واجهة مشروع التنبؤ باستهلاك الطاقة باستخدام GRU',
            description: 'نموذج Deep Learning جرى تدريبه وضبط معلماته للتنبؤ بمقدار استهلاك الكهرباء في الساعة التالية ضمن سيناريو منزل ذكي.',
            idea: 'يعتمد النموذج على قراءات الساعات الأربع الماضية للتنبؤ بالاستهلاك خلال الساعة القادمة. ركّز العمل على تدريب نموذج GRU وتجربة ضبط المعلمات (Hyperparameter Tuning) للوصول إلى إعدادات مناسبة للمهمة.',
            technologies: ['GRU', 'Deep Learning', 'Time Series', 'Hyperparameter Tuning', 'Energy Forecasting']
        },
        hotel: {
            title: 'تصميم شبكة فندق الأوس',
            image: 'assets/project-network.webp',
            alt: 'مخطط شبكة فندق الأوس بفرعيه',
            description: 'تصميم ومحاكاة شبكة حاسوبية لفندق الأوس الذي يتكون من فرعين، مع غرفة تحكم مشتركة تسهّل إدارة الشبكة ومتابعة الأجهزة والبيانات.',
            idea: 'تم تصميم بنية تربط فرعي الفندق ضمن تصور شبكي يتيح الإدارة والمتابعة من غرفة تحكم مركزية مشتركة. نُفذ العمل ومحاكاته باستخدام Cisco Packet Tracer.',
            technologies: ['Cisco Packet Tracer', 'Computer Networks', 'Network Topology', 'Centralized Management']
        },
        contracting: {
            title: 'نظام إدارة شركات المقاولات',
            image: 'assets/project-contracting.webp',
            alt: 'لوحة تحكم نظام إدارة شركة المقاولات',
            description: 'نظام برمجي صُمم استجابةً لمشكلة ميدانية تتمثل في غياب الجانب التقني والهيكلي المنظم لإدارة أعمال البناء والمقاولات في المجتمع الحضرمي.',
            idea: 'يهدف النظام إلى دعم تنظيم وإدارة أعمال شركات المقاولات من خلال تطبيق برمجي وقاعدة بيانات. تم بناء المشروع باستخدام Python وSQL Server.',
            technologies: ['Python', 'SQL Server', 'Database Systems', 'Business Management']
        }
    };

    const projectModalElement = document.getElementById('projectModal');
    const projectModal = (projectModalElement && window.bootstrap && window.bootstrap.Modal)
        ? window.bootstrap.Modal.getOrCreateInstance(projectModalElement)
        : null;

    $(document).on('click', '.project-open', function () {
        const project = projectDetails[$(this).data('project')];
        if (!project || !projectModal) return;

        $('#projectModalTitle').text(project.title);
        $('#modalProjectImage').attr({src: project.image, alt: project.alt});
        $('#modalProjectDescription').text(project.description);
        $('#modalProjectIdea').text(project.idea);
        const $tech = $('#modalProjectTech').empty();
        project.technologies.forEach((technology) => {
            $('<span>').text(technology).appendTo($tech);
        });
        projectModal.show();
    });

    // Filter project cards by their specialization.
    $('.filter-btn').on('click', function () {
        const filter = $(this).data('filter');
        $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
        $(this).addClass('active').attr('aria-pressed', 'true');

        let visibleCount = 0;
        $('.project-item').each(function () {
            const categories = String($(this).data('category')).split(' ');
            const shouldShow = filter === 'all' || categories.includes(filter);
            $(this).toggleClass('is-hidden', !shouldShow);
            if (shouldShow) visibleCount += 1;
        });
        $('#filterEmpty').prop('hidden', visibleCount !== 0);
    });

    // Contact form validation: validate on input/blur and prepare a mailto draft.
    const fieldRules = {
        contactName: {
            validate: (value) => value.trim().length >= 2,
            message: 'يرجى كتابة اسم صحيح (حرفان على الأقل).'
        },
        contactEmail: {
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
            message: 'يرجى إدخال بريد إلكتروني صحيح.'
        },
        contactSubject: {
            validate: (value) => value.trim().length >= 3,
            message: 'يرجى كتابة موضوع للرسالة.'
        },
        contactMessage: {
            validate: (value) => value.trim().length >= 10,
            message: 'يجب أن تتكون الرسالة من 10 أحرف على الأقل.'
        }
    };

    function validateField(element, showEmpty = false) {
        const rule = fieldRules[element.id];
        if (!rule) return true;
        const value = $(element).val();
        const valid = rule.validate(value);
        const shouldShowError = !valid && (showEmpty || value.length > 0 || element.dataset.touched === 'true');
        $(element).toggleClass('is-invalid', shouldShowError).toggleClass('is-valid', valid);
        $(element).attr('aria-invalid', shouldShowError ? 'true' : 'false');
        return valid;
    }

    Object.keys(fieldRules).forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;
        $(element).on('input blur', function () {
            if (this.type === 'email') this.value = this.value.replace(/\s/g, '');
            if (this.matches(':focus')) this.dataset.touched = 'true';
            validateField(this, false);
            $('#formStatus').removeClass('success error').text('');
        });
        $(element).on('blur', function () {
            this.dataset.touched = 'true';
            validateField(this, false);
        });
    });

    $('#contactForm').on('submit', function (event) {
        event.preventDefault();
        const formFields = Object.keys(fieldRules).map((id) => document.getElementById(id));
        const results = formFields.map((field) => {
            field.dataset.touched = 'true';
            return validateField(field, true);
        });
        const allValid = results.every(Boolean);
        const $status = $('#formStatus');

        if (!allValid) {
            $status.removeClass('success').addClass('error').text('تحقق من الحقول المحددة ثم حاول مجددًا.');
            const firstInvalid = formFields.find((field) => !fieldRules[field.id].validate($(field).val()));
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const name = $('#contactName').val().trim();
        const email = $('#contactEmail').val().trim();
        const subject = $('#contactSubject').val().trim();
        const message = $('#contactMessage').val().trim();
        const body = `الاسم: ${name}\nالبريد الإلكتروني: ${email}\n\n${message}`;
        const mailto = `mailto:lyh215414@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        $status.removeClass('error').addClass('success').text('تم التحقق من البيانات. سيتم فتح تطبيق البريد لإرسال رسالتك.');
        window.location.href = mailto;
    });

    // Header links close the mobile navigation after selection.
    $('.navbar-nav .nav-link').on('click', function () {
        const navElement = document.getElementById('mainNav');
        if (navElement && navElement.classList.contains('show') && window.bootstrap && window.bootstrap.Collapse) {
            window.bootstrap.Collapse.getOrCreateInstance(navElement).hide();
        }
    });

    // Scroll progress, active section, back-to-top and reduced particle detail while scrolling.
    const progress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    let scrollIdleHandle;
    let isScrolling = false;
    let lastScrollY = window.scrollY;

    function onScroll() {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
        backToTop.classList.toggle('visible', window.scrollY > 520);
        isScrolling = true;
        $body.addClass('is-scrolling');
        window.clearTimeout(scrollIdleHandle);
        scrollIdleHandle = window.setTimeout(() => {
            isScrolling = false;
            $body.removeClass('is-scrolling');
        }, 160);

        const currentY = window.scrollY;
        const direction = currentY >= lastScrollY ? 'down' : 'up';
        lastScrollY = currentY;
        document.documentElement.dataset.scrollDirection = direction;

        let activeId = 'home';
        document.querySelectorAll('main section[id]').forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 145 && rect.bottom > 145) activeId = section.id;
        });
        $('.navbar-nav .nav-link').removeClass('active');
        $(`.navbar-nav .nav-link[href="#${activeId}"]`).addClass('active');
    }

    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();

    $('#backToTop').on('click', () => window.scrollTo({top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth'}));
    $('#currentYear').text(new Date().getFullYear());

    // Interactive particle background. Lines gather around the pointer; fewer links are
    // drawn during scrolling to keep the page calm and lightweight.
    const canvas = document.getElementById('particleCanvas');
    const context = canvas && canvas.getContext ? canvas.getContext('2d', {alpha: true}) : null;
    const pointer = {x: -1000, y: -1000, active: false};
    let particles = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrame = 0;
    const baseDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const maxParticles = window.innerWidth < 600 ? 36 : 68;

    function makeParticles() {
        const areaCount = Math.floor((width * height) / 18000);
        const count = Math.max(22, Math.min(maxParticles, areaCount));
        particles = Array.from({length: count}, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - .5) * .22,
            vy: (Math.random() - .5) * .22,
            radius: Math.random() * 1.35 + .75
        }));
    }

    function resizeCanvas() {
        if (!canvas || !context) return;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * baseDpr);
        canvas.height = Math.floor(height * baseDpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(baseDpr, 0, 0, baseDpr, 0, 0);
        makeParticles();
    }

    function drawParticles(timestamp) {
        if (!canvas || !context) return;
        if (document.hidden) {
            frameId = 0;
            return;
        }
        if (timestamp - lastFrame < 28) {
            frameId = window.requestAnimationFrame(drawParticles);
            return;
        }
        lastFrame = timestamp;
        context.clearRect(0, 0, width, height);

        const isDark = root.getAttribute('data-theme') === 'dark';
        const scrolling = isScrolling;
        const rgb = getComputedStyle(root).getPropertyValue('--particle').trim() || '37, 99, 235';
        const linkDistance = scrolling ? 76 : 112;
        const cursorRadius = scrolling ? 0 : 205;
        const pointAlpha = isDark ? .5 : .40;

        particles.forEach((particle) => {
            if (!prefersReducedMotion) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                if (particle.x < -8 || particle.x > width + 8) particle.vx *= -1;
                if (particle.y < -8 || particle.y > height + 8) particle.vy *= -1;
            }
            context.beginPath();
            context.arc(particle.x, particle.y, scrolling ? particle.radius * .75 : particle.radius, 0, Math.PI * 2);
            context.fillStyle = `rgba(${rgb}, ${pointAlpha})`;
            context.fill();
        });

        for (let i = 0; i < particles.length; i += 1) {
            for (let j = i + 1; j < particles.length; j += 1) {
                const a = particles[i];
                const b = particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance >= linkDistance) continue;

                const nearPointer = pointer.active && !scrolling &&
                    (Math.hypot(a.x - pointer.x, a.y - pointer.y) < cursorRadius ||
                        Math.hypot(b.x - pointer.x, b.y - pointer.y) < cursorRadius);
                const alpha = (1 - distance / linkDistance) * (nearPointer ? .36 : .075) * (scrolling ? .42 : 1);
                context.beginPath();
                context.moveTo(a.x, a.y);
                context.lineTo(b.x, b.y);
                context.strokeStyle = `rgba(${rgb}, ${alpha})`;
                context.lineWidth = nearPointer ? .9 : .55;
                context.stroke();
            }
        }

        if (pointer.active && !scrolling) {
            const nearby = particles
                .map((particle) => ({particle, distance: Math.hypot(particle.x - pointer.x, particle.y - pointer.y)}))
                .filter((item) => item.distance < cursorRadius)
                .sort((a, b) => a.distance - b.distance)
                .slice(0, 12);

            nearby.forEach(({particle, distance}) => {
                const alpha = (1 - distance / cursorRadius) * .34;
                context.beginPath();
                context.moveTo(pointer.x, pointer.y);
                context.lineTo(particle.x, particle.y);
                context.strokeStyle = `rgba(${rgb}, ${alpha})`;
                context.lineWidth = .85;
                context.stroke();
            });
        }

        frameId = window.requestAnimationFrame(drawParticles);
    }

    function startParticles() {
        if (!canvas || !context || frameId || document.hidden) return;
        frameId = window.requestAnimationFrame(drawParticles);
    }

    function stopParticles() {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
    }

    window.addEventListener('resize', resizeCanvas, {passive: true});
    window.addEventListener('mousemove', (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
    }, {passive: true});
    window.addEventListener('mouseout', (event) => {
        if (!event.relatedTarget) pointer.active = false;
    }, {passive: true});
    window.addEventListener('touchmove', (event) => {
        if (event.touches && event.touches[0]) {
            pointer.x = event.touches[0].clientX;
            pointer.y = event.touches[0].clientY;
            pointer.active = true;
        }
    }, {passive: true});
    window.addEventListener('touchend', () => {
        pointer.active = false;
    }, {passive: true});
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopParticles();
        else startParticles();
    });

    resizeCanvas();
    startParticles();

    // Avoid leaving a pointer trail stuck on touch-only devices.
    if (!('ontouchstart' in window)) {
        window.addEventListener('blur', () => {
            pointer.active = false;
        });
    }
})(jQuery);
