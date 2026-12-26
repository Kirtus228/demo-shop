(function () {
  'use strict';

  document.body.classList.add('js');

  // Telegram-аккаунт для кнопок. Можно переопределить ссылкой: ?tg=brandstore_brn
  var params = new URLSearchParams(window.location.search);
  var tgUser = (params.get('tg') || 'your_shop').replace(/[^a-zA-Z0-9_]/g, '');
  var tgUrl = 'https://t.me/' + tgUser;

  document.querySelectorAll('[data-tg]').forEach(function (a) {
    a.setAttribute('href', tgUrl);
  });

  // Выбор цвета и размера
  document.querySelectorAll('.swatches').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('.swatch');
      if (!btn) return;
      group.querySelectorAll('.swatch').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  });

  document.querySelectorAll('.sizes').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('.size');
      if (!btn) return;
      group.querySelectorAll('.size').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  });

  // Копирование текста с запасным вариантом для старых браузеров
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  // Кнопка «Забронировать»
  document.querySelectorAll('.card__order').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.card');
      if (!card) return;
      var product = card.getAttribute('data-product') || 'вещь';
      var colorBtn = card.querySelector('.swatch.is-active');
      var sizeBtn = card.querySelector('.size.is-active');
      var parts = [product];
      if (colorBtn) parts.push(colorBtn.getAttribute('data-color'));
      if (sizeBtn) parts.push('размер ' + sizeBtn.textContent.trim());

      var text = 'Здравствуйте! Хочу забронировать: ' + parts.join(', ') + '.';
      copyText(text).then(function () {
        showToast('Сообщение скопировано — вставьте его в чат Telegram');
      }).catch(function () {
        showToast('Напишите в Telegram: ' + text);
      });
      window.open(tgUrl, '_blank', 'noopener');
    });
  });

  // Появление блоков при прокрутке
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealItems.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
