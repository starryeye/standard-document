(() => {
  const narrow = matchMedia("(max-width: 600px)");
  const examples = Array.from(document.querySelectorAll(".st-reader pre[data-jwe-example]"), box => {
    const hint = document.createElement("p");
    hint.className = "jwe-scroll-hint";
    hint.id = box.id + "-scroll";
    hint.textContent = "오른쪽으로 스크롤하면 예제의 나머지를 볼 수 있습니다.";
    hint.hidden = true;
    box.before(hint);
    return {box, hint};
  });
  const update = () => {
    const show = examples.map(({box}) => narrow.matches && box.clientWidth > 0
      && box.scrollWidth > box.clientWidth + 1);
    examples.forEach(({box, hint}, i) => {
      if (hint.hidden === !show[i]) return;
      hint.hidden = !show[i];
      if (show[i]) {
        box.tabIndex = 0;
        box.setAttribute("aria-describedby", hint.id);
      } else {
        box.removeAttribute("tabindex");
        box.removeAttribute("aria-describedby");
      }
    });
  };
  const observer = new ResizeObserver(update);
  examples.forEach(({box}) => observer.observe(box));
  narrow.addEventListener("change", update);
  document.fonts.ready.then(update);
  update();
})();
