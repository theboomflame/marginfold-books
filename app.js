const choices = document.querySelectorAll("[data-event-filter]");
const events = document.querySelectorAll("[data-kind]");
const results = document.querySelector("#event-count");
choices.forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.eventFilter;
    choices.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    let count = 0;
    events.forEach((item) => {
      item.hidden = kind !== "all" && item.dataset.kind !== kind;
      if (!item.hidden) count++;
    });
    results.textContent = count === 1 ? "Showing 1 event." : "Showing " + count + " events.";
  });
});
