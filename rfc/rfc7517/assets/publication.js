(() => {
  const mobile = window.matchMedia("(max-width: 40rem)");
  const state = Array.from(
    document.querySelectorAll(".st-reader pre[data-rfc7517-example]"),
    (block) => {
      const id = "rfc7517-scroll-" + block.dataset.rfc7517Example;
      const hint = document.createElement("p");
      hint.id = id;
      hint.className = "rfc7517-scroll-hint";
      hint.textContent = "예제의 나머지 내용은 가로로 스크롤해 볼 수 있습니다.";
      hint.hidden = true;
      block.before(hint);
      return { block, hint, id };
    }
  );
  const update = () => {
    const results = state.map(({ block }) =>
      mobile.matches && block.clientWidth > 0 && block.scrollWidth > block.clientWidth
    );
    state.forEach(({ block, hint, id }, i) => {
      if (hint.hidden === !results[i]) return;
      hint.hidden = !results[i];
      if (results[i]) {
        block.setAttribute("aria-describedby", id);
        block.tabIndex = 0;
      } else {
        block.removeAttribute("aria-describedby");
        block.removeAttribute("tabindex");
      }
    });
  };
  const observer = new ResizeObserver(update);
  for (const { block } of state) observer.observe(block);
  mobile.addEventListener("change", update);
  document.fonts.ready.then(update);
  update();
})();
