(() => {
  const narrow = matchMedia("(max-width: 40rem)");
  const boxes = Array.from(document.querySelectorAll(".st-reader pre[data-rfc7515-example]"), code => {
    const tip = document.createElement("p");
    tip.className = "rfc7515-scroll-hint";
    tip.id = code.id + "-scroll";
    tip.textContent = "오른쪽으로 스크롤하면 이 예제의 나머지를 볼 수 있습니다.";
    tip.hidden = true;
    code.before(tip);
    return { code, tip };
  });
  const update = () => {
    const show = boxes.map(({ code }) => narrow.matches && code.clientWidth > 0 && code.scrollWidth > code.clientWidth);
    boxes.forEach(({ code, tip }, i) => {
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
  boxes.forEach(({ code }) => observer.observe(code));
  narrow.addEventListener("change", update);
  document.fonts.ready.then(update);
  update();
})();
