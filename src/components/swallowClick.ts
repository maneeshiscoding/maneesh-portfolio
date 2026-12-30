/** Cancels the click a browser sends when something that was dragged is let go. */
export function swallowClick() {
  const stop = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };
  window.addEventListener("click", stop, { capture: true, once: true });
  // No click follows when the pointer is let go somewhere else.
  setTimeout(() => window.removeEventListener("click", stop, true), 50);
}
