const choices = document.querySelectorAll("[data-event-filter]");
const events = document.querySelectorAll("[data-kind]");
const results = document.querySelector("#event-count");
choices.forEach((button) => {
  button.addEventListener("click", () => {
    const motion = typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kind = button.dataset.eventFilter;
    choices.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    let count = 0;
    events.forEach((item) => {
      item.hidden = kind !== "all" && item.dataset.kind !== kind;
      if (!item.hidden) {
        if (motion && item.animate) item.animate([{opacity:.35, transform:"translateY(7px)"},{opacity:1, transform:"none"}],{duration:420,easing:"ease-out"});
        count++;
      }
    });
    results.textContent = count === 1 ? "Showing 1 event." : "Showing " + count + " events.";
  });
});

const shelfLab = document.querySelector("[data-shelf-lab]");
if (shelfLab) {
  const links = [...shelfLab.querySelectorAll("[data-shelf-pick]")];
  const pages = [...shelfLab.querySelectorAll("[data-shelf-page]")];
  shelfLab.querySelector(".book-pages").hidden = false;
  function openShelf(current) {
    const shelf = current.dataset.shelfPick;
    links.forEach(link => link.setAttribute("aria-pressed", String(link === current)));
    pages.forEach(page => {
      const active = page.dataset.shelfPage === shelf;
      if (active && page.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && page.animate) {
        page.animate([{ opacity: .3, transform: "rotateY(-11deg) translateX(-12px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
      page.hidden = !active;
    });
  }
  links.forEach(link => {
    link.setAttribute("role", "button");
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openShelf(link);
    });
    link.addEventListener("keydown", event => {
      if (event.key !== " ") return;
      event.preventDefault();
      openShelf(link);
    });
  });
  openShelf(links[0]);
}
