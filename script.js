(() => {
  const tgParam = new URLSearchParams(location.search).get('tg');
  const tgUser = tgParam && /^[a-zA-Z0-9_]{3,32}$/.test(tgParam) ? tgParam : null;
  const tgBase = tgUser ? `https://t.me/${tgUser}` : null;

  if (tgBase) {
    document.querySelectorAll('[data-tg]').forEach((link) => {
      link.href = tgBase;
    });
  }

  document.querySelectorAll('[data-offer]').forEach((offer) => {
    const product = offer.dataset.product;
    const colors = [...offer.querySelectorAll('input[data-color]')];
    const sizes = [...offer.querySelectorAll('input[data-size]')];
    const colorLabel = offer.querySelector('[data-color-label]');
    const sizeLabel = offer.querySelector('[data-size-label]');
    const order = offer.querySelector('[data-order]');

    const update = () => {
      const color = colors.find((input) => input.checked)?.dataset.colorName || '';
      const size = sizes.find((input) => input.checked)?.value || '';
      if (colorLabel) colorLabel.textContent = color;
      if (sizeLabel) sizeLabel.textContent = size;
      if (!order) return;
      const chat = tgBase || order.href.split('?')[0];
      const text = `Здравствуйте! Хочу забронировать: ${product}, цвет ${color}, размер ${size}.`;
      order.href = `${chat}?text=${encodeURIComponent(text)}`;
    };

    offer.addEventListener('change', update);
    update();
  });
})();
