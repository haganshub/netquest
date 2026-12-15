// Modal backdrop events target the dialog itself, just like clicks on its padding.
for (const dialog of document.querySelectorAll("dialog")) {
  let press = null;
  function onBackdrop(event) {
    if (event.target !== dialog) return false;
    const box = dialog.getBoundingClientRect();
    return (
      event.clientX < box.left ||
      event.clientX >= box.right ||
      event.clientY < box.top ||
      event.clientY >= box.bottom
    );
  }

  dialog.addEventListener("pointerdown", (event) => {
    press = event.isPrimary && event.button === 0 && onBackdrop(event)
      ? { x: event.clientX, y: event.clientY }
      : null;
  });
  dialog.addEventListener("pointercancel", () => { press = null; });
  dialog.addEventListener("close", () => { press = null; });
  dialog.addEventListener("click", (event) => {
    const start = press;
    press = null;
    if (!start || !onBackdrop(event)) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) <= 6) {
      dialog.close();
    }
  });
}
