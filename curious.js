// A tiny pretend shell for the "Just Curious" door.
(() => {
  const screen = document.getElementById("screen");
  const form = document.getElementById("form");
  const input = document.getElementById("cli");
  const terminal = document.getElementById("terminal");
  const hintButtons = document.querySelectorAll(".hints button");

  const history = [];
  let historyIndex = -1;

  // -------- Output helpers --------
  function append(html, cls = "line") {
    const el = document.createElement("div");
    el.className = cls;
    el.innerHTML = html;
    screen.appendChild(el);
    screen.scrollTop = screen.scrollHeight;
    return el;
  }

  function spacer() {
    append("", "line line--spacer");
  }

  // Types text into the screen one character at a time.
  function typeLine(text, cls = "line", speed = 14) {
    return new Promise((resolve) => {
      const el = document.createElement("div");
      el.className = cls;
      screen.appendChild(el);
      let i = 0;
      const id = setInterval(() => {
        if (i >= text.length) {
          clearInterval(id);
          resolve();
          return;
        }
        el.textContent += text[i++];
        screen.scrollTop = screen.scrollHeight;
      }, speed);
    });
  }

  function echoCommand(cmd) {
    append(
      `<span class="prompt">visitor@curiosity:~$</span>${escapeHtml(cmd)}`,
      "line line--cmd"
    );
  }

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // -------- Commands --------
  const ascii = String.raw`
         .*.
        / | \         welcome, curious one
       /  |  \
      *---+---*       you've opened door III
       \  |  /
        \ | /
         '*'
  `;

  const commands = {
    help() {
      append("available commands:", "line line--muted");
      const cmds = [
        ["about",      "who is marquita, in about 60 seconds"],
        ["hobbies",    "things i do when nobody's paying me"],
        ["reading",    "what's on the nightstand"],
        ["nowplaying", "current music on loop"],
        ["stack",      "tools i reach for most"],
        ["coffee",     "my coffee order (very important)"],
        ["poem",       "a short poem, generated slowly"],
        ["hire",       "teleport to the hire-me door"],
        ["collab",     "teleport to the collaborate door"],
        ["secret",     "there is a secret. can you find more?"],
        ["matrix",     "..."],
        ["clear",      "wipe the screen"],
        ["exit",       "back to the three doors"],
      ];
      const lines = cmds
        .map(
          ([c, d]) =>
            `  <span class="line--accent">${c.padEnd(12)}</span> <span class="line--muted">${d}</span>`
        )
        .join("<br>");
      append(lines);
      spacer();
    },

    about() {
      append(`<pre class="ascii">${ascii}</pre>`);
      append(
        `hi — i'm marquita. i make software that tries to respect the person using it.`,
        "line"
      );
      append(
        `by day, a product designer and engineer. by night, a tinkerer, occasional essayist, and reluctant gardener.`,
        "line"
      );
      spacer();
      append(
        `<dl class="kv">
          <dt>based in</dt><dd>the pacific northwest</dd>
          <dt>working on</dt><dd>tools that feel calm</dd>
          <dt>believes in</dt><dd>small teams, slow internet</dd>
          <dt>least favourite</dt><dd>pop-ups that ask for your email</dd>
        </dl>`
      );
    },

    hobbies() {
      append("in no particular order —", "line line--muted");
      const list = [
        "baking sourdough (80% success rate)",
        "collecting strange fonts",
        "getting lost on purpose",
        "building mechanical keyboards",
        "learning korean (slowly)",
        "hiking when the weather misbehaves",
        "reading one novel and three nonfiction at once",
      ];
      list.forEach((h) => append(`  · ${h}`));
      spacer();
    },

    reading() {
      append("currently on the nightstand:", "line line--muted");
      const books = [
        ["A Pattern Language",            "Alexander, Ishikawa, Silverstein"],
        ["The Timeless Way of Building",  "Christopher Alexander"],
        ["Piranesi",                      "Susanna Clarke"],
        ["Humble Pi",                     "Matt Parker"],
      ];
      books.forEach(
        ([t, a]) =>
          append(
            `  <span class="line--accent">${t}</span> <span class="line--muted">— ${a}</span>`
          )
      );
      spacer();
    },

    nowplaying() {
      append(`<dl class="kv">
        <dt>this week</dt><dd>Nala Sinephro — <em>Endlessness</em></dd>
        <dt>on walks</dt><dd>Fred again.. — <em>ten days</em></dd>
        <dt>deep work</dt><dd>Hania Rani — <em>Ghosts</em></dd>
        <dt>guilty</dt><dd>the same three ABBA songs, forever</dd>
      </dl>`);
    },

    stack() {
      append("tools i reach for most:", "line line--muted");
      const tags = [
        "TypeScript", "React", "Next.js", "SwiftUI",
        "Figma", "Linear", "Obsidian", "Raycast",
        "Tailwind", "Postgres", "SQLite", "Godot",
      ];
      append(tags.map((t) => `<span class="tag">${t}</span>`).join(" "));
      spacer();
    },

    coffee() {
      append("my order, for the record:", "line line--muted");
      append(`  double espresso, splash of oat, no sugar.`);
      append(`  if it's before 8am: add a cortado chaser.`);
      append(`  if it's raining: a pour-over, black, and a seat by the window.`);
      spacer();
    },

    async poem() {
      const lines = [
        "doors are not walls —",
        "they are walls that remember",
        "how to say yes.",
        "",
        "— for whichever door you chose.",
      ];
      for (const l of lines) {
        await typeLine(l, "line line--accent", 35);
      }
      spacer();
    },

    hire() {
      append("opening door I…", "line line--muted");
      setTimeout(() => (window.location.href = "hire.html"), 500);
    },

    collab() {
      append("opening door II…", "line line--muted");
      setTimeout(() => (window.location.href = "collaborate.html"), 500);
    },

    secret() {
      append(
        "there are at least three more. try commands that feel silly.",
        "line line--muted"
      );
      append(
        "hint: 'sudo', 'konami', 'fortune', and 'love' all do something.",
        "line line--accent"
      );
      spacer();
    },

    sudo() {
      append(
        "nice try. you already have root here — be kind with it.",
        "line line--err"
      );
      spacer();
    },

    konami() {
      append(
        "up up down down left right left right B A — +30 lives granted.",
        "line line--ok"
      );
      terminal.classList.add("shake");
      setTimeout(() => terminal.classList.remove("shake"), 600);
    },

    fortune() {
      const fortunes = [
        "the best time to plant a tree was 20 years ago. the second best time is now.",
        "if you can't decide, go outside.",
        "the feature nobody asked for is often the one they end up loving.",
        "make it work, make it right, make it kind.",
        "today's idea is tomorrow's regret — ship it anyway.",
      ];
      const pick = fortunes[Math.floor(Math.random() * fortunes.length)];
      append(`🥠 ${pick}`, "line line--accent");
      spacer();
    },

    love() {
      append("❤  you too, anonymous visitor.", "line line--accent");
      spacer();
    },

    async matrix() {
      append("entering the construct…", "line line--muted");
      await sleep(400);
      runMatrix();
    },

    clear() {
      screen.innerHTML = "";
    },

    exit() {
      append("closing terminal…", "line line--muted");
      setTimeout(() => (window.location.href = "index.html"), 500);
    },

    // alias
    cls() { commands.clear(); },
    ls() {
      append("about  collaborate.html  hire.html  index.html  secrets/", "line line--muted");
    },
    whoami() { append("a pleasantly curious person", "line line--accent"); spacer(); },
    date() { append(new Date().toString(), "line line--muted"); spacer(); },
    pwd() { append("/home/visitor/curiosity", "line line--muted"); spacer(); },
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // -------- Matrix rain easter egg --------
  function runMatrix() {
    const overlay = document.createElement("div");
    overlay.className = "matrix-overlay";
    const canvas = document.createElement("canvas");
    overlay.appendChild(canvas);
    document.body.appendChild(overlay);

    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const chars = "アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF+-*/<>".split("");
    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    let frames = 0;
    const id = setInterval(() => {
      ctx.fillStyle = "rgba(6, 4, 16, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#c3a6ff";
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      frames++;
      if (frames > 220) {
        clearInterval(id);
        overlay.style.transition = "opacity 0.6s ease";
        overlay.style.opacity = "0";
        setTimeout(() => overlay.remove(), 700);
      }
    }, 40);
  }

  // -------- Dispatch --------
  async function run(raw) {
    const cmd = raw.trim();
    echoCommand(cmd);
    if (!cmd) return;

    history.push(cmd);
    historyIndex = history.length;

    const [name] = cmd.toLowerCase().split(/\s+/);
    const fn = commands[name];
    if (!fn) {
      append(
        `command not found: ${escapeHtml(name)} — try <span class="line--accent">help</span>`,
        "line line--err"
      );
      spacer();
      return;
    }
    await fn();
  }

  // -------- Boot sequence --------
  async function boot() {
    await typeLine("curiosity v1.0  —  a very small shell", "line line--muted", 10);
    await typeLine("type 'help' for commands. type 'exit' when you've had enough.", "line line--muted", 10);
    spacer();
    await sleep(200);
    await typeLine("hello, curious one. 👋", "line line--accent", 20);
    spacer();
    input.focus();
  }

  // -------- Wire up --------
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = "";
    run(value);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] ?? "";
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] ?? "";
    } else if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      commands.clear();
    }
  });

  hintButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.dataset.cmd;
      if (!cmd) return;
      input.value = cmd;
      input.focus();
      form.dispatchEvent(new Event("submit"));
    });
  });

  // Clicking anywhere on the terminal focuses the input.
  terminal.addEventListener("click", () => input.focus());

  // Konami sequence listener (global).
  const konami = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
    "b", "a",
  ];
  let kIdx = 0;
  window.addEventListener("keydown", (e) => {
    if (document.activeElement === input && e.key.length === 1) return;
    const want = konami[kIdx];
    if (e.key === want || e.key.toLowerCase() === want) {
      kIdx++;
      if (kIdx === konami.length) {
        kIdx = 0;
        commands.konami();
      }
    } else {
      kIdx = 0;
    }
  });

  boot();
})();
