(function () {
  'use strict';

  /**
   * HeartCountdown — màn đếm ngược 3s kèm trái tim animation.
   * API: mount(root, callbacks), begin(), stop().
   * - Khi begin(): hiển thị trái tim lớn ở giữa màn, đếm ngược 3-2-1 (mỗi số 1s)
   * - Trái tim pulse/đập nhịp trong suốt countdown
   * - Sau 3s -> gọi onWin() -> enterEnding() (qua script.js)
   * - Pause: Escape / visibilitychange (dừng countdown)
   * - e2e hook: window.__heartTest khi URL có ?e2e=1 (state(), forceStart())
   */

  const CFG = {
    COUNTDOWN_SEC: 3,   // số giây đếm ngược
    WIN_DELAY_MS: 500,  // delay sau countdown xong mới gọi onWin
  };

  // ── trạng thái cục bộ ───────────────────────────────────────────────────
  let root = null;        // container #heart-root
  let cbs = {};           // callbacks từ mount()
  let active = false;     // countdown đang chạy
  let cdTimer = null;     // setTimeout của countdown
  let cdIdx = 0;          // index số hiện tại (0..COUNTDOWN_SEC-1)

  // ── phần tử DOM ─────────────────────────────────────────────────────────
  let cdNumEls = [];      // các .cd-num
  let cdHeartEl = null;   // .cd-heart (SVG trái tim lớn)

  // ── e2e hook (chỉ khi ?e2e=1) ───────────────────────────────────────────
  let test = {
    state: () => ({ active, cdIdx }),
    forceStart: () => { if (!active) beginCountdown(); },
  };

  // ── hiển thị số theo index, ẩn các số khác ──────────────────────────────
  function showNum(idx) {
    cdNumEls.forEach(function (n, j) {
      n.style.display = j === idx ? 'block' : 'none';
    });
  }

  // ── bắt đầu/lặp countdown ───────────────────────────────────────────────
  function beginCountdown() {
    if (!active) return;
    showNum(cdIdx);
    cdHeartEl && cdHeartEl.classList.add('cd-heart--beat');

    cdTimer = setTimeout(function () {
      if (!active) return;
      cdIdx++;
      if (cdIdx < CFG.COUNTDOWN_SEC) {
        beginCountdown(); // số tiếp theo
      } else {
        // countdown xong → ẩn hết, tắt pulse, gọi onWin
        showNum(-1); // ẩn tất cả
        cdHeartEl && cdHeartEl.classList.remove('cd-heart--beat');
        setTimeout(function () {
          active = false;
          if (cbs && cbs.onWin) cbs.onWin();
        }, CFG.WIN_DELAY_MS);
      }
    }, 1000);
  }

  // ── mount ───────────────────────────────────────────────────────────────
  function mount($root, cbs_) {
    root = $root;
    cbs = cbs_ || {};

    cdNumEls = Array.from(root.querySelectorAll('.cd-num'));
    cdHeartEl = root.querySelector('.cd-heart');

    // ẩn toàn bộ số ban đầu
    cdNumEls.forEach(function (n) { n.style.display = 'none'; });

    // keyboard: Escape để dừng/trở về
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        stop();
      }
    });

    // e2e hook
    if (window.location.search.includes('e2e=1')) {
      window.__heartTest = test;
    }
  }

  // ── bắt đầu countdown ───────────────────────────────────────────────────
  function begin() {
    if (active) return;
    active = true;
    cdIdx = 0;
    cdNumEls.forEach(function (n) { n.style.display = 'none'; });
    cdHeartEl && cdHeartEl.classList.remove('cd-heart--beat');
    beginCountdown();
  }

  // ── dừng countdown ──────────────────────────────────────────────────────
  function stop() {
    active = false;
    clearTimeout(cdTimer);
    cdTimer = null;
    cdNumEls.forEach(function (n) { n.style.display = 'none'; });
    cdHeartEl && cdHeartEl.classList.remove('cd-heart--beat');
    try { delete window.__heartTest; } catch (e) { }
  }

  // ── exports ─────────────────────────────────────────────────────────────
  window.HeartGame = {
    mount: mount,
    begin: begin,
    stop: stop,
    __testOnly: { test: test },
  };

})();
