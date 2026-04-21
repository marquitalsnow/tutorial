// Landing page: animate a door open before navigating.
(() => {
  const doors = document.querySelectorAll(".door");
  const overlay = document.querySelector(".transition");

  doors.forEach((door) => {
    door.addEventListener("click", (event) => {
      // Respect meta / middle / ctrl clicks — let the browser do the default.
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.button === 1
      ) {
        return;
      }
      const href = door.getAttribute("href");
      if (!href) return;
      event.preventDefault();

      door.classList.add("is-opening");
      setTimeout(() => overlay?.classList.add("is-active"), 420);
      setTimeout(() => {
        window.location.href = href;
      }, 820);
    });
  });

  // Subtle parallax on the glow orb — follows the cursor a little.
  const glow = document.querySelector(".glow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
  }
})();
