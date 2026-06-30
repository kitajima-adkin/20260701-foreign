// smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const targetOffsetTop = window.pageYOffset + targetElement.getBoundingClientRect().top;
        window.scrollTo({
          top: targetOffsetTop,
          behavior: "smooth"
        });
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.header-navToggle');
  const body = document.body;
  const html = document.documentElement; // htmlタグを取得

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      const hamburgerMenu = document.querySelector('.header-hamburger');
      const mainLogo = document.querySelector('.header-main-logo'); // ロゴ要素を取得

      if (hamburgerMenu) {
        hamburgerMenu.classList.toggle('active');
        if (hamburgerMenu.classList.contains('active')) {
          body.style.overflow = 'hidden';
          html.style.overflow = 'hidden'; // htmlタグにもスクロール禁止を設定
          if (mainLogo) mainLogo.classList.add('active'); // ロゴにactiveを追加
        } else {
          body.style.overflow = 'auto';
          html.style.overflow = 'auto'; // スクロール許可
          if (mainLogo) mainLogo.classList.remove('active'); // ロゴからactiveを削除
        }
      }
    });
  }
});

// フェード
(function() {
  const targets = document.querySelectorAll('[data-intersection], [data-intersection-parent]');
  const options = {
      root: null,
      rootMargin: '-20% 0px -20% 0px',
      threshold: 0
  }
  const intersect = (entries, observer) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('is-show');
              observer.unobserve(entry.target);
          }
      });
  }
  const observer = new IntersectionObserver(intersect, options);
  targets.forEach(target => {
      observer.observe(target);
  });
})();

// 吹き出しの出現
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll('.schedule-balloon-reserve'); // PCとSPの両方を取得

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible'); // 対象の要素にクラスを追加
        }, 1500);
      }
    });
  });

  targets.forEach(target => observer.observe(target)); // 各要素を監視
});

// 吹き出しの出現2
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll('.trip-balloon-start'); // PCとSPの両方を取得

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible'); // 対象の要素にクラスを追加
        }, 1500);
      }
    });
  });

  targets.forEach(target => observer.observe(target)); // 各要素を監視
});

// 吹き出しの出現2
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll('.trip_interior_balloon_regularseat'); // PCとSPの両方を取得

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible'); // 対象の要素にクラスを追加
        }, 1500);
      }
    });
  });

  targets.forEach(target => observer.observe(target)); // 各要素を監視
});

// シャドウのストライプフェード
document.addEventListener("DOMContentLoaded", () => {
  const tripTicket = document.querySelector(".trip-ticket");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          tripTicket.classList.add("in-view");
        }, 1600);
        observer.unobserve(tripTicket); // 一度だけ実行するために監視を停止
      }
    });
  });

  observer.observe(tripTicket);
});