// Plays each screen recording while it is on screen, and runs the tabbed viewers.
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dark = matchMedia("(prefers-color-scheme: dark)");

  // The hero has a dark-mode recording too.
  for (const video of document.querySelectorAll("video[data-dark-src]")) {
    const light = { src: video.getAttribute("src"), poster: video.getAttribute("poster") };
    const apply = () => {
      const next = dark.matches ? { src: video.dataset.darkSrc, poster: video.dataset.darkPoster } : light;
      if (video.getAttribute("src") === next.src) return;
      video.poster = next.poster;
      video.src = next.src;
    };
    apply();
    dark.addEventListener("change", apply);
  }

  const videos = [...document.querySelectorAll(".clip video")];
  if (reduceMotion) {
    videos.forEach((video) => (video.controls = true));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) target.play().catch(() => {});
          else target.pause();
        }
      },
      { threshold: 0.35 }
    );
    videos.forEach((video) => observer.observe(video));
  }

  for (const viewer of document.querySelectorAll("[data-viewer]")) {
    const tabs = [...viewer.querySelectorAll("[role=tab]")];
    const video = viewer.querySelector("video");
    const select = (tab) => {
      const clip = tab.dataset.clip;
      tabs.forEach((other) => other.setAttribute("aria-selected", String(other === tab)));
      viewer.querySelectorAll(".pane").forEach((pane) => (pane.hidden = pane.dataset.for !== clip));
      video.poster = `assets/clips/${clip}.jpg`;
      video.src = `assets/clips/${clip}.mp4`;
      if (!reduceMotion) video.play().catch(() => {});
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const next = tabs[(index + step + tabs.length) % tabs.length];
        next.focus();
        select(next);
      });
    });
  }
})();
