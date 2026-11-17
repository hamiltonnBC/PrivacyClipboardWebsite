/*
 * Looping feature demos.
 *
 * Each <figure data-demo="name"> holds a static mock of the app. A demo is a script that
 * changes that mock step by step; it runs while the figure is on screen and starts over
 * from the original markup each loop. With reduced motion on, a demo jumps straight to its
 * final frame and stays there.
 *
 * To replace a demo with a real recording later, swap the figure's .win for
 * <video autoplay muted loop playsinline src="..."></video> and drop its data-demo attribute.
 */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageIsDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };

  class Stopped extends Error {}

  function context(root, run) {
    const $ = (k) => root.querySelector(`[data-k="${k}"]`);
    const $$ = (sel) => [...root.querySelectorAll(sel)];
    const wait = (ms) =>
      new Promise((resolve, reject) => {
        if (run.stopped) return reject(new Stopped());
        if (reduce) return resolve();
        setTimeout(() => (run.stopped ? reject(new Stopped()) : resolve()), ms);
      });
    const el = (k) => (typeof k === "string" ? $(k) : k);
    const show = (k) => el(k).classList.add("show");
    const hide = (k) => el(k).classList.remove("show");
    const type = async (k, text, speed = 45) => {
      const node = el(k);
      node.classList.add("typing");
      for (const ch of text) {
        node.textContent += ch;
        await wait(speed + Math.random() * speed * 0.6);
      }
      node.classList.remove("typing");
    };
    const press = async (k) => {
      const node = el(k);
      node.classList.add("press");
      await wait(150);
      node.classList.remove("press");
    };
    const key = async (node) => {
      node.classList.add("down");
      await wait(130);
      node.classList.remove("down");
    };
    return { root, $, $$, wait, show, hide, type, press, key };
  }

  /* ───────── Demo scripts ───────── */
  const demos = {
    hero: {
      pops: ["preview", "out"],
      reset: (c) => c.$("new").classList.add("gone"),
      async run(c) {
        await c.wait(900);
        c.$("new").classList.remove("gone");
        await c.wait(450);
        c.$("new").classList.add("is-sel");
        c.show("preview");
        await c.wait(1400);
        c.show("out");
        await c.wait(4200);
      },
    },

    redact: {
      async run(c) {
        const spans = c.$$(".d");
        const found = c.$("found");
        await c.wait(700);
        for (const [i, s] of spans.entries()) {
          s.classList.add("found");
          found.textContent = `${i + 1} found`;
          await c.wait(520);
        }
        found.textContent = "4 found · connection string, name, email, secret";
        await c.wait(1500);
        await c.press("copy");
        for (const s of spans) {
          s.innerHTML = s.dataset.r;
          s.classList.remove("found");
          s.classList.add("out");
          await c.wait(170);
        }
        found.textContent = "Redacted version copied";
        await c.wait(3600);
      },
    },

    teach: {
      pops: ["markbtn", "sheet", "note"],
      async run(c) {
        const sel = c.$("sel");
        await c.wait(800);
        sel.classList.add("on");
        await c.wait(500);
        c.show("markbtn");
        await c.wait(900);
        await c.press("markbtn");
        c.hide("markbtn");
        c.show("sheet");
        await c.wait(700);
        await c.type("name", "Codename");
        await c.wait(300);
        await c.type("rep", "<CODENAME>", 35);
        await c.wait(600);
        await c.press("save");
        c.hide("sheet");
        sel.classList.remove("on", "sel");
        sel.classList.add("hl");
        sel.setAttribute("data-t", "CODENAME");
        await c.wait(500);
        c.show("note");
        await c.wait(3600);
      },
    },

    auto: {
      pops: ["toast"],
      async run(c) {
        const clip = c.$("clip");
        const original = clip.textContent;
        const bubble = c.root.querySelector(".bubble");
        await c.wait(900);
        clip.textContent = "<CONNECTION_STRING>";
        clip.classList.add("red");
        await c.wait(1100);
        c.$("paste").textContent = "Here it is: <CONNECTION_STRING>";
        await c.wait(300);
        c.show("toast");
        await c.wait(2600);
        c.hide("toast");
        await c.wait(500);
        // switch to an unprotected app
        c.$("app").textContent = "Notes";
        c.$("mode").textContent = "Not protected";
        c.$("mode").style.color = "var(--w-muted)";
        bubble.textContent = "Staging access (for me)";
        c.$("paste").textContent = "";
        clip.textContent = original;
        clip.classList.remove("red");
        await c.wait(1100);
        c.$("paste").textContent = original;
        await c.wait(3200);
      },
    },

    capture: {
      pops: ["sheet", "row", "namefield"],
      async run(c) {
        await c.wait(700);
        c.$("sel").classList.add("on");
        await c.wait(600);
        for (const k of c.$("keys").children) {
          k.classList.add("down");
          await c.wait(120);
        }
        await c.wait(200);
        for (const k of c.$("keys").children) k.classList.remove("down");
        c.$("keys").classList.add("away");
        c.show("sheet");
        await c.wait(1300);
        c.$("c1").classList.add("is-sel");
        await c.wait(500);
        c.show("namefield");
        await c.wait(300);
        await c.type("name", "Payments live key");
        await c.wait(700);
        c.hide("sheet");
        c.$("sel").classList.remove("on");
        await c.wait(350);
        c.show("row");
        await c.wait(3600);
      },
    },

    panel: {
      async run(c) {
        const acts = c.$$(".act");
        const kk = c.$("kk");
        const foot = c.$("foot");
        const focus = (i) => {
          acts.forEach((a, j) => a.classList.toggle("focus", i === j));
          foot.innerHTML = acts[i].dataset.d;
        };
        const arrow = (a, b) =>
          Math.floor(a / 2) === Math.floor(b / 2) ? (b > a ? "→" : "←") : b > a ? "↓" : "↑";
        await c.wait(800);
        await c.key(kk);
        c.$("grid").classList.add("show");
        focus(0);
        await c.wait(1400);
        const path = [0, 1, 3, 2, 4, 5, 3, 2];
        for (let i = 1; i < path.length; i++) {
          kk.textContent = arrow(path[i - 1], path[i]);
          await c.key(kk);
          focus(path[i]);
          await c.wait(1250);
        }
        kk.textContent = "↩";
        await c.key(kk);
        await c.press(acts[2]);
        foot.textContent = "Opening Use in Terminal…";
        await c.wait(2600);
      },
    },

    vault: {
      pops: ["touch", "done"],
      async run(c) {
        await c.wait(800);
        c.$("target").classList.add("is-sel");
        await c.wait(600);
        c.show("touch");
        await c.wait(1500);
        c.$("fp").classList.add("ok");
        await c.wait(700);
        c.hide("touch");
        c.show("done");
        for (let s = 120; s >= 112; s--) {
          c.$("count").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
          await c.wait(380);
        }
        await c.wait(1600);
      },
    },

    terminal: {
      pops: ["ok", "l1", "l2", "l3", "l4", "l5"],
      async run(c) {
        await c.wait(600);
        await c.type("name", "OPENAI_API_KEY", 55);
        c.show("ok");
        await c.wait(1000);
        c.show("l1");
        await c.type(
          "t1",
          `export OPENAI_API_KEY="$(security find-generic-password -s 'PrivacyClipboard.env' -a 'OPENAI_API_KEY' -w)"`,
          9
        );
        await c.wait(700);
        c.show("l2");
        await c.type("t2", "python list_models.py", 40);
        await c.wait(600);
        c.show("l3");
        await c.wait(900);
        c.show("l4");
        await c.type("t4", 'grep -c "sk-" ~/.zshrc', 40);
        await c.wait(400);
        c.show("l5");
        await c.wait(3400);
      },
    },

    links: {
      pops: ["badge"],
      async run(c) {
        await c.wait(1000);
        c.$("trk").classList.add("mark");
        await c.wait(1400);
        await c.press("btn");
        c.$("trk").classList.add("cut");
        c.$("btn").style.opacity = "0.4";
        await c.wait(800);
        c.show("badge");
        await c.wait(3600);
      },
    },

    tags: {
      async run(c) {
        const rows = ["r1", "r2", "r3", "r4", "r5"].map(c.$);
        const filter = (inc, exc) =>
          rows.forEach((r) => {
            const tags = [...r.querySelectorAll(".chip")].map((x) => x.textContent);
            const keep = inc.every((t) => tags.includes(t)) && !exc.some((t) => tags.includes(t));
            r.classList.toggle("hide", !keep);
          });
        await c.wait(700);
        rows[0].classList.add("is-sel");
        await c.wait(600);
        for (const [name, cls] of [["work", "c-blue"], ["urgent", "c-orange"]]) {
          const chip = document.createElement("i");
          chip.className = `chip ${cls}`;
          chip.textContent = name;
          c.$("c1").append(chip);
          await c.wait(500);
        }
        await c.wait(600);
        rows[0].classList.remove("is-sel");
        c.$("ph").style.display = "none";
        await c.type("q", "#work", 80);
        filter(["work"], []);
        await c.wait(1100);
        await c.type("q", " -#done", 80);
        filter(["work"], ["done"]);
        await c.wait(3400);
      },
    },

    expire: {
      async run(c) {
        let a = 6, b = 9;
        await c.wait(900);
        while (b > 0) {
          await c.wait(650);
          if (a > 0) {
            a--;
            c.$("t1").textContent = `0:0${a}`;
            if (a === 0) {
              c.$("r1").classList.add("gone");
              c.$("cl").innerHTML = "Clipboard: <code>(cleared with the expired item)</code>";
            }
          }
          b--;
          c.$("t2").textContent = `0:0${b}`;
          if (b === 0) c.$("r2").classList.add("gone");
        }
        await c.wait(3200);
      },
    },

    clear: {
      reset: (c) => c.$("tagpick").classList.add("closed"),
      async run(c) {
        await c.wait(1000);
        c.$("tagged").classList.add("on");
        c.$("tagpick").classList.remove("closed");
        c.$("n").textContent = "142";
        await c.wait(1300);
        c.$("tw").classList.add("kept");
        c.$("tw").textContent = "work · kept";
        c.$("n").textContent = "133";
        await c.wait(1300);
        await c.press("go");
        await c.wait(3000);
      },
    },

    glance: {
      async run(c) {
        const pick = async (row, pv, ms = 1500) => {
          c.$$(".row").forEach((r) => r.classList.toggle("is-sel", r === c.$(row)));
          c.$$(".pv").forEach((p) => p.classList.toggle("show", p === c.$(pv)));
          await c.wait(ms);
        };
        await pick("a", "pa", 1200);
        await pick("b", "pb");
        await pick("c", "pc");
        await pick("d", "pd", 1000);
        c.$("win").classList.add(pageIsDark() ? "scheme-light" : "scheme-dark");
        await c.wait(700);
        await pick("b", "pb");
        await pick("c", "pc", 2400);
      },
    },

    send: {
      pops: ["browser"],
      async run(c) {
        await c.wait(1000);
        c.$("plane").classList.add("on");
        await c.wait(500);
        c.$("plane").classList.remove("on");
        c.show("browser");
        await c.wait(1100);
        c.$("box").textContent = "tulip-Orbit-7741";
        await c.wait(800);
        await c.press("mk");
        await c.wait(3200);
      },
    },
  };

  /* ───────── Runner ───────── */
  function setup(fig) {
    const demo = demos[fig.dataset.demo];
    if (!demo) return;
    const pristine = fig.innerHTML;
    let run = null;

    const prepare = (c) => {
      for (const k of demo.pops || []) c.$(k)?.classList.add("pop");
      demo.reset?.(c);
    };

    async function loop(r) {
      while (!r.stopped) {
        fig.innerHTML = pristine;
        const c = context(fig, r);
        prepare(c);
        try {
          await demo.run(c);
        } catch (e) {
          if (e instanceof Stopped) return;
          throw e;
        }
        if (reduce) return; // stay on the final frame
      }
    }

    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !run) {
          run = { stopped: false };
          loop(run);
        } else if (!entry.isIntersecting && run) {
          run.stopped = true;
          run = null;
        }
      },
      { threshold: 0.3 }
    ).observe(fig);

    // Show a sensible first frame before it ever scrolls into view.
    prepare(context(fig, { stopped: false }));
  }

  document.querySelectorAll("[data-demo]").forEach(setup);
})();
