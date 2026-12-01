/* ملف JavaScript: وظائف الموقع مكتوبة بدوال قصيرة وواضحة */

$(document).ready(function () {
  // 1) الوضع الفاتح والداكن
  function changeTheme(theme) {
    $('html').attr('data-theme', theme);

    if (theme === 'dark') {
      $('#themeIcon').attr('class', 'bi bi-sun');
    } else {
      $('#themeIcon').attr('class', 'bi bi-moon-stars');
    }
  }

  // استرجاع آخر وضع اختاره الزائر
  const savedTheme = localStorage.getItem('abdullatif-theme') || 'light';
  changeTheme(savedTheme);

  $('#themeToggle').on('click', function () {
    const currentTheme = $('html').attr('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    changeTheme(newTheme);
    localStorage.setItem('abdullatif-theme', newTheme);
  });

  // 2) إظهار العناصر عند التمرير إليها
  $('html').addClass('js-enabled');
  const revealObserver = new IntersectionObserver(function (items) {
    items.forEach(function (item) {
      if (item.isIntersecting) {
        item.target.classList.add('visible');
        revealObserver.unobserve(item.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(function (element) {
    revealObserver.observe(element);
  });

  // 3) معلومات المشاريع التي تظهر في النافذة المنبثقة
  const projects = {
    diabetes: {
      title: 'نموذج التنبؤ باحتمالية الإصابة بالسكري',
      image: 'assets/project-diabetes.webp',
      description: 'مشروع في مجال Machine Learning لتوقع احتمالية الإصابة بمرض السكري من خلال بيانات الفحوصات.',
      idea: 'بُني النموذج باستخدام Decision Tree. يعتمد على مؤشرات مثل Glucose وInsulin وBMI. المشروع تعليمي ولا يغني عن استشارة الطبيب.',
      tools: ['Decision Tree', 'Machine Learning', 'Glucose', 'Insulin', 'BMI']
    },
    gru: {
      title: 'التنبؤ باستهلاك الطاقة في منزل ذكي',
      image: 'assets/project-gru.webp',
      description: 'نموذج Deep Learning جرى تدريبه وضبط معلماته للتنبؤ باستهلاك الكهرباء في الساعة القادمة.',
      idea: 'يستخدم النموذج بيانات استهلاك الساعات الأربع الماضية للتنبؤ بمقدار الاستهلاك خلال الساعة التالية، باستخدام GRU.',
      tools: ['GRU', 'Deep Learning', 'Time Series', 'Hyperparameter Tuning']
    },
    hotel: {
      title: 'تصميم شبكة فندق الأوس',
      image: 'assets/project-network.webp',
      description: 'تصميم شبكة لفندق يتكون من فرعين، مع غرفة تحكم مشتركة تسهّل إدارة الأجهزة ومتابعة البيانات.',
      idea: 'تم تصميم ومحاكاة الشبكة باستخدام Cisco Packet Tracer، مع ربط الفرعين بغرفة تحكم مشتركة.',
      tools: ['Cisco Packet Tracer', 'Computer Networks', 'Network Design']
    },
    contracting: {
      title: 'نظام إدارة شركات المقاولات',
      image: 'assets/project-contracting.webp',
      description: 'نظام برمجي لمعالجة غياب التنظيم التقني والهيكلي في إدارة أعمال البناء والمقاولات في المجتمع الحضرمي.',
      idea: 'تم تطوير النظام باستخدام Python وربطه بقاعدة بيانات SQL Server للمساعدة في تنظيم أعمال المقاولات.',
      tools: ['Python', 'SQL Server', 'Database Systems']
    }
  };

  // فتح نافذة المشروع وتعبئة معلوماتها
  $('.project-open, .project-image').on('click', function () {
    const projectId = $(this).data('project');
    const project = projects[projectId];

    if (!project) return;

    $('#modalTitle').text(project.title);
    $('#modalImage').attr({ src: project.image, alt: project.title });
    $('#modalDescription').text(project.description);
    $('#modalIdea').text(project.idea);
    $('#modalTech').empty();

    project.tools.forEach(function (tool) {
      $('#modalTech').append('<span class="badge text-bg-primary">' + tool + '</span>');
    });

    const modalElement = document.getElementById('projectModal');
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  });

  // 4) تصفية المشاريع حسب التخصص
  $('.filter-btn').on('click', function () {
    const selectedCategory = $(this).data('filter');
    let shownProjects = 0;

    $('.filter-btn').removeClass('btn-primary').addClass('btn-outline-primary');
    $(this).removeClass('btn-outline-primary').addClass('btn-primary');

    $('.project-item').each(function () {
      const category = $(this).data('category');
      const show = selectedCategory === 'all' || category === selectedCategory;

      $(this).toggleClass('hidden', !show);
      if (show) shownProjects++;
    });

    $('#noProjects').prop('hidden', shownProjects !== 0);
  });

  // 5) فحص حقول نموذج التواصل
  function checkField(id) {
    const field = $('#' + id);
    const value = field.val().trim();
    let isValid = false;

    if (id === 'contactName') isValid = value.length >= 2;
    if (id === 'contactEmail') isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (id === 'contactSubject') isValid = value.length >= 3;
    if (id === 'contactMessage') isValid = value.length >= 10;

    field.toggleClass('is-invalid', !isValid);
    field.toggleClass('is-valid', isValid);
    return isValid;
  }

  // التحقق أثناء الكتابة أو عند مغادرة الحقل
  $('#contactName, #contactEmail, #contactSubject, #contactMessage').on('input blur', function () {
    checkField(this.id);
    $('#formStatus').text('');
  });

  // عند الإرسال: نفحص كل الحقول ثم نفتح رسالة البريد
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();

    const validName = checkField('contactName');
    const validEmail = checkField('contactEmail');
    const validSubject = checkField('contactSubject');
    const validMessage = checkField('contactMessage');

    if (!validName || !validEmail || !validSubject || !validMessage) {
      $('#formStatus').text('يرجى تصحيح الحقول المحددة.').addClass('text-danger');
      $('.form-control.is-invalid').first().trigger('focus');
      return;
    }

    const name = $('#contactName').val().trim();
    const email = $('#contactEmail').val().trim();
    const subject = $('#contactSubject').val().trim();
    const message = $('#contactMessage').val().trim();
    const body = 'الاسم: ' + name + '\nالبريد: ' + email + '\n\n' + message;
    const mailLink = 'mailto:lyh215414@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    $('#formStatus').removeClass('text-danger').addClass('text-success').text('البيانات صحيحة. سيتم فتح تطبيق البريد الآن.');
    window.location.href = mailLink;
  });

  // 6) إغلاق قائمة الهاتف بعد اختيار أحد الأقسام
  $('.navbar-nav .nav-link').on('click', function () {
    const menu = document.getElementById('mainNav');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });

  // 7) زر العودة للأعلى والسنة الحالية
  $('#currentYear').text(new Date().getFullYear());
  $(window).on('scroll', function () {
    $('#backToTop').toggleClass('visible', window.scrollY > 400);
  });

  $('#backToTop').on('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 8) خلفية النقاط المتحركة
  const canvas = document.getElementById('particles');
  const context = canvas.getContext('2d');
  const pointer = { x: -1000, y: -1000 };
  let points = [];
  let width = 0;
  let height = 0;
  let isScrolling = false;
  let scrollTimer;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // تحديد حجم اللوحة وإنشاء نقاط جديدة
  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = Math.min(55, Math.max(25, Math.floor(width / 22)));
    points = [];

    for (let i = 0; i < count; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4
      });
    }
  }

  // رسم النقاط والخطوط القريبة من الماوس
  function drawParticles() {
    context.clearRect(0, 0, width, height);

    const color = getComputedStyle(document.documentElement)
      .getPropertyValue('--particle').trim();

    points.forEach(function (point, index) {
      if (!reduceMotion) {
        point.x += point.speedX;
        point.y += point.speedY;
      }

      // إعادة النقطة إلى الجهة المقابلة عند خروجها من الشاشة
      if (point.x < 0) point.x = width;
      if (point.x > width) point.x = 0;
      if (point.y < 0) point.y = height;
      if (point.y > height) point.y = 0;

      context.beginPath();
      context.arc(point.x, point.y, isScrolling ? 1.3 : 2, 0, Math.PI * 2);
      context.fillStyle = 'rgba(' + color + ', 0.45)';
      context.fill();

      // ربط النقاط القريبة ببعضها
      for (let next = index + 1; next < points.length; next++) {
        const other = points[next];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);

        if (distance < (isScrolling ? 65 : 100)) {
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          const lineOpacity = isScrolling ? 0.035 : 0.12;
          context.strokeStyle = 'rgba(' + color + ', ' + (1 - distance / 100) * lineOpacity + ')';
          context.stroke();
        }
      }

      // الماوس يربط النقاط القريبة منه
      const mouseDistance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
      if (!isScrolling && mouseDistance < 150) {
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(pointer.x, pointer.y);
        context.strokeStyle = 'rgba(' + color + ', ' + (1 - mouseDistance / 150) * 0.45 + ')';
        context.stroke();
      }
    });

  }

  // تحريك نقطة الماوس وتغيير حجم الخلفية عند تغيير حجم الشاشة
  $(window).on('mousemove', function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  $(window).on('resize', resizeCanvas);
  $(window).on('scroll', function () {
    isScrolling = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () { isScrolling = false; }, 180);
  });

  // مواصلة الرسم ما دامت صفحة الموقع ظاهرة
  let animationId;
  function animateParticles() {
    drawParticles();
    if (!document.hidden) animationId = requestAnimationFrame(animateParticles);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(animationId);
    else if (!reduceMotion) animateParticles();
  });

  resizeCanvas();
  if (reduceMotion) drawParticles();
  else animateParticles();
});
