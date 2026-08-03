/**
 * 张家港世博环保科技有限公司 - 主脚本
 */

(function(){
  'use strict';

  // ========== 导航固定 ==========
  var nav = document.querySelector('.nav');
  var header = document.querySelector('.header');
  if (nav && header) {
    var navTop = nav.offsetTop;
    window.addEventListener('scroll', function(){
      if (window.scrollY > navTop) {
        nav.classList.add('navfixed');
      } else {
        nav.classList.remove('navfixed');
      }
    });
  }

  // ========== Banner 轮播 ==========
  function initBanner() {
    var banner = document.querySelector('.banner');
    if (!banner) return;
    var slides = banner.querySelectorAll('.slick-slide');
    if (slides.length < 2) return;

    var current = 0;
    var total = slides.length;
    var dotsContainer = banner.querySelector('.slick-dots');

    // 初始化
    slides.forEach(function(s, i) {
      s.style.display = i === 0 ? 'block' : 'none';
    });

    // 创建指示点
    if (!dotsContainer) {
      dotsContainer = document.createElement('div');
      dotsContainer.className = 'slick-dots';
      banner.appendChild(dotsContainer);
    }
    dotsContainer.innerHTML = '';
    for (var i = 0; i < total; i++) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.textContent = (i + 1);
      if (i === 0) li.className = 'slick-active';
      (function(idx) {
        btn.addEventListener('click', function() {
          goTo(idx);
        });
      })(i);
      li.appendChild(btn);
      dotsContainer.appendChild(li);
    }

    function goTo(idx) {
      slides[current].style.display = 'none';
      dotsContainer.children[current].classList.remove('slick-active');
      current = idx;
      slides[current].style.display = 'block';
      dotsContainer.children[current].classList.add('slick-active');
    }

    function next() {
      goTo((current + 1) % total);
    }

    // 自动播放 5秒
    var timer = setInterval(next, 5000);

    // 鼠标悬停暂停
    banner.addEventListener('mouseenter', function() { clearInterval(timer); });
    banner.addEventListener('mouseleave', function() { timer = setInterval(next, 5000); });
  }

  // ========== 案例筛选 ==========
  function initCaseFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var caseCards = document.querySelectorAll('.case-card');
    if (!filterBtns.length || !caseCards.length) return;

    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');

        caseCards.forEach(function(card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ========== 案例Tab(首页) ==========
  function initCaseTabs() {
    var tabs = document.querySelectorAll('.caseTitle li');
    if (!tabs.length) return;

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        // 可以在此添加切换案例内容的逻辑
      });
    });
  }

  // ========== 新闻Tab(首页) ==========
  function initNewsTabs() {
    var tabs = document.querySelectorAll('.newstit li');
    if (!tabs.length) return;

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        // 可以在此添加切换新闻内容的逻辑
      });
    });
  }

  // ========== 滚动动画 ==========
  function initScrollAnim() {
    var elements = document.querySelectorAll('.fade-up');
    if (!elements.length) return;

    function check() {
      var windowHeight = window.innerHeight;
      elements.forEach(function(el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < windowHeight - 60) {
          el.classList.add('visible');
        }
      });
    }

    window.addEventListener('scroll', check);
    check(); // 初始检查
  }

  // ========== 返回顶部 ==========
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'back-to-top';
      btn.textContent = '↑';
      btn.title = '返回顶部';
      document.body.appendChild(btn);
    }

    window.addEventListener('scroll', function() {
      if (window.scrollY > 500) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    });

    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== 移动端导航 ==========
  function initMobileNav() {
    var toggle = document.querySelector('.mobile-toggle');
    var overlay = document.querySelector('.mobile-overlay');
    var mobileNav = document.querySelector('.mobile-nav');
    var closeBtn = document.querySelector('.mobile-nav-close');

    if (!toggle) return;

    toggle.addEventListener('click', function() {
      overlay.classList.add('show');
      mobileNav.classList.add('show');
      document.body.style.overflow = 'hidden';
    });

    function close() {
      overlay.classList.remove('show');
      mobileNav.classList.remove('show');
      document.body.style.overflow = '';
    }

    if (overlay) overlay.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);

    // 点击移动端导航链接关闭
    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach(function(a) {
        a.addEventListener('click', close);
      });
    }
  }

  // ========== 联系表单 ==========
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var origText = btn.textContent;
      btn.textContent = '提交中...';
      btn.disabled = true;

      // 模拟提交
      setTimeout(function() {
        btn.textContent = '✓ 提交成功！我们会尽快联系您';
        btn.style.background = '#2e7d32';
        form.reset();
        setTimeout(function() {
          btn.textContent = origText;
          btn.disabled = false;
          btn.style.background = '';
        }, 3000);
      }, 1000);
    });
  }

  // ========== 搜索 ==========
  function initSearch() {
    var form = document.querySelector('.hsearch_form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
      var input = form.querySelector('input[type="text"]');
      if (!input.value.trim()) {
        e.preventDefault();
      }
    });
  }

  // ========== 初始化 ==========
  document.addEventListener('DOMContentLoaded', function() {
    initBanner();
    initCaseFilter();
    initCaseTabs();
    initNewsTabs();
    initScrollAnim();
    initBackToTop();
    initMobileNav();
    initContactForm();
    initSearch();
  });

})();
