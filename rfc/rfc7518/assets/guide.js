(() => {
  const narrow = matchMedia("(max-width: 600px)");
  const boxes = Array.from(document.querySelectorAll(".st-reader pre[data-jwa-scroll]"), code => {
    const tip = document.createElement("p");
    tip.className = "jwa-scroll-hint";
    tip.id = code.id + "-scroll";
    tip.textContent = code.dataset.jwaScroll === "table"
      ? "오른쪽으로 스크롤하면 표의 나머지 열을 볼 수 있습니다."
      : "오른쪽으로 스크롤하면 예제의 나머지를 볼 수 있습니다.";
    tip.hidden = true;
    code.before(tip);
    return { code, tip };
  });
  const update = () => {
    const show = boxes.map(({code}) => narrow.matches && code.clientWidth > 0
      && code.scrollWidth > code.clientWidth + 1);
    boxes.forEach(({code, tip}, i) => {
      if (tip.hidden === !show[i]) return;
      tip.hidden = !show[i];
      if (show[i]) {
        code.tabIndex = 0;
        code.setAttribute("aria-describedby", tip.id);
      } else {
        code.removeAttribute("tabindex");
        code.removeAttribute("aria-describedby");
      }
    });
  };
  const observer = new ResizeObserver(update);
  boxes.forEach(({code}) => observer.observe(code));
  narrow.addEventListener("change", update);
  document.fonts.ready.then(update);
  update();
})();
