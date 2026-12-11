(function () {
  const hiddenUntilKey = 'signatureXmasPopupHiddenUntil';
  const hiddenUntil = Number(localStorage.getItem(hiddenUntilKey) || 0);
  if (hiddenUntil > Date.now()) return;

  const popup = document.createElement('div');
  popup.className = 'xmas-popup';
  popup.setAttribute('role', 'presentation');
  popup.innerHTML = `
    <section class="xmas-popup__dialog" role="dialog" aria-modal="true" aria-label="시그니처 행정사사무소 크리스마스 인사">
      <button class="xmas-popup__close" type="button" aria-label="팝업 닫기">&times;</button>
      <img class="xmas-popup__image" src="./x-mas.png" alt="따뜻한 크리스마스와 행복한 연말연시 보내세요. 시그니처 행정사사무소 드림" />
      <div class="xmas-popup__footer">
        <button class="xmas-popup__today" type="button">오늘 하루 보지 않기</button>
      </div>
    </section>`;

  const closeButton = popup.querySelector('.xmas-popup__close');
  const todayButton = popup.querySelector('.xmas-popup__today');
  let previouslyFocused = null;

  const closePopup = () => {
    popup.classList.remove('is-open');
    document.body.classList.remove('xmas-popup-open');
    window.setTimeout(() => popup.remove(), 180);
    previouslyFocused?.focus?.();
  };

  const hideForToday = () => {
    const tomorrow = new Date();
    tomorrow.setHours(24, 0, 0, 0);
    localStorage.setItem(hiddenUntilKey, String(tomorrow.getTime()));
    closePopup();
  };

  closeButton.addEventListener('click', closePopup);
  todayButton.addEventListener('click', hideForToday);
  popup.addEventListener('click', (event) => {
    if (event.target === popup) closePopup();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && popup.isConnected) closePopup();
  });

  document.body.appendChild(popup);
  previouslyFocused = document.activeElement;
  window.requestAnimationFrame(() => {
    popup.classList.add('is-open');
    document.body.classList.add('xmas-popup-open');
    closeButton.focus();
  });
})();
