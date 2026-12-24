// ============================================================
// 陈琪个人网站 · 全局交互脚本
// ============================================================

(function () {
  "use strict";

  // ---------- SVG 图标（内联，避免外部依赖） ----------
  const ICONS = {
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    stop:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    sparkle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>',
    briefcase:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    monitor:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    trendingUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  // 注入图标的占位替换
  function injectIcons(root) {
    root = root || document;
    root.querySelectorAll("[data-icon]").forEach(function (el) {
      const name = el.getAttribute("data-icon");
      el.innerHTML = icon(name);
    });
  }

  // ---------- 顶部导航吸顶 + 移动菜单 ----------
  function initHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const onScroll = function () {
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("mobileMenu");
    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        const open = menu.classList.toggle("open");
        toggle.classList.toggle("open", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      menu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          menu.classList.remove("open");
          toggle.classList.remove("open");
          document.body.style.overflow = "";
        });
      });
    }
  }

  // ---------- 滚动入场动画 ----------
  function observeReveal(els) {
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("revealed");
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  function initReveal() {
    observeReveal(document.querySelectorAll("[data-reveal]"));
  }

  // 动态渲染的内容（如项目详情）需要单独再挂一次入场动画
  function reinitReveal(scope) {
    observeReveal(scope.querySelectorAll("[data-reveal]"));
  }

  // ---------- 页脚年份 ----------
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  // ---------- 联系信息填充 ----------
  function initContact() {
    document.querySelectorAll("[data-mailto]").forEach(function (el) {
      if (CONFIG.email) {
        el.setAttribute("href", "mailto:" + CONFIG.email);
        el.textContent = CONFIG.email;
      } else {
        el.removeAttribute("href");
        el.textContent = CONFIG.emailPlaceholder;
      }
    });
    // 头像占位
    document.querySelectorAll("[data-avatar]").forEach(function (el) {
      if (CONFIG.avatar) {
        el.innerHTML = '<img src="' + CONFIG.avatar + '" alt="陈琪头像" style="width:100%;height:100%;object-fit:cover;object-position:center 25%;border-radius:50%;" />';
      } else {
        el.textContent = CONFIG.name.charAt(0);
      }
    });
    // 简历下载按钮（站内所有带 data-resume-dl 的按钮）
    initResumeButtons(document);
    // 简历站内预览（弹窗）
    initResumePreview();
  }

  // 把 data-resume-dl 按钮绑定为直接下载简历 PDF
  function initResumeButtons(scope) {
    scope.querySelectorAll("[data-resume-dl]").forEach(function (el) {
      if (CONFIG.resumeFile) {
        el.setAttribute("href", CONFIG.resumeFile);
        el.setAttribute("download", CONFIG.resumeFileName || "简历.pdf");
        el.removeAttribute("disabled");
      }
    });
  }

  // ---------- 简历站内预览（弹窗 + 关闭按钮） ----------
  function initResumePreview() {
    const triggers = document.querySelectorAll("[data-resume-preview]");
    if (!triggers.length) return;

    triggers.forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        if (!CONFIG.resumeFile) return;

        // 避免重复创建
        if (document.getElementById("resumePreview")) return;

        const overlay = document.createElement("div");
        overlay.id = "resumePreview";
        overlay.className = "resume-preview";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "简历预览");

        const dialogBox = document.createElement("div");
        dialogBox.className = "resume-preview-box";

        const head = document.createElement("div");
        head.className = "resume-preview-head";
        const title = document.createElement("span");
        title.className = "resume-preview-title";
        title.textContent = CONFIG.resumeFileName || "简历预览";
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "resume-preview-close";
        closeBtn.setAttribute("aria-label", "关闭预览");
        closeBtn.innerHTML = icon("close");
        head.appendChild(title);
        head.appendChild(closeBtn);

        const frame = document.createElement("iframe");
        frame.className = "resume-preview-frame";
        frame.title = "简历预览";
        frame.src = CONFIG.resumeFile;

        dialogBox.appendChild(head);
        dialogBox.appendChild(frame);
        overlay.appendChild(dialogBox);
        document.body.appendChild(overlay);

        // 关闭逻辑：按钮、遮罩点击、Esc、关闭后清理并释放 body 滚动锁
        function close() {
          document.removeEventListener("keydown", onKey);
          overlay.classList.add("is-closing");
          window.setTimeout(function () {
            overlay.remove();
            document.documentElement.classList.remove("resume-preview-lock");
          }, 180);
        }
        function onKey(e) {
          if (e.key === "Escape") close();
        }
        closeBtn.addEventListener("click", close);
        overlay.addEventListener("click", function (e) {
          if (e.target === overlay) close();
        });
        document.addEventListener("keydown", onKey);

        // 锁定背景滚动
        document.documentElement.classList.add("resume-preview-lock");
        // 触发进场动画
        window.requestAnimationFrame(function () {
          overlay.classList.add("is-open");
        });
      });
    });
  }

  // ---------- 首页个人介绍逐字输出 ----------
  function initTypewriter() {
    const group = document.querySelector("[data-typewriter-group]");
    if (!group) return null;

    const blocks = Array.from(group.querySelectorAll("[data-typewriter]"));
    if (!blocks.length) return null;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return {
        restart: function () {},
        pause: function () {},
        resume: function () {},
        sync: function () {},
        finish: function () {},
      };
    }

    let nextStart = 0;
    const items = blocks.map(function (el) {
      const text = el.textContent;
      const measure = document.createElement("span");
      const output = document.createElement("span");
      const chars = Array.from(text);
      measure.className = "typewriter-measure";
      output.className = "typewriter-output";
      measure.setAttribute("aria-hidden", "true");
      output.setAttribute("aria-hidden", "true");
      measure.textContent = text;
      el.textContent = "";
      el.classList.add("typewriter-ready");
      el.appendChild(measure);
      el.appendChild(output);

      const item = {
        output: output,
        chars: chars,
        speed: Number(el.getAttribute("data-type-speed")) || 34,
        start: nextStart,
        end: nextStart + chars.length,
      };
      nextStart = item.end + 1;
      return item;
    });

    const fullText = items
      .map(function (item) {
        return item.chars.join("");
      })
      .join("\n");
    const fullChars = Array.from(fullText);
    let displayed = 0;
    let timer = null;
    let state = "idle";
    let voiceMode = false;
    let externalSync = false;

    function clearTimer() {
      if (timer === null) return;
      window.clearTimeout(timer);
      timer = null;
    }

    function render(count, showCursor) {
      displayed = Math.max(0, Math.min(fullChars.length, count));
      items.forEach(function (item) {
        const localCount = Math.max(0, Math.min(item.chars.length, displayed - item.start));
        item.output.textContent = item.chars.slice(0, localCount).join("");
        item.output.classList.toggle(
          "is-typing",
          showCursor && displayed >= item.start && displayed < item.end
        );
      });
    }

    function currentItem() {
      return (
        items.find(function (item) {
          return displayed >= item.start && displayed <= item.end;
        }) || items[items.length - 1]
      );
    }

    function nextDelay() {
      const char = fullChars[displayed - 1];
      if (char === "\n") return voiceMode ? 420 : 280;
      const item = currentItem();
      const base = voiceMode ? 210 : item.speed;
      const pause = /[。！？；]/.test(char) ? (voiceMode ? 300 : 130) : /[，：、]/.test(char) ? (voiceMode ? 120 : 65) : 0;
      return base + pause;
    }

    function finish() {
      clearTimer();
      state = "complete";
      voiceMode = false;
      externalSync = false;
      render(fullChars.length, false);
    }

    function tick() {
      timer = null;
      if (state !== "playing") return;
      if (displayed >= fullChars.length) {
        finish();
        return;
      }
      render(displayed + 1, true);
      timer = window.setTimeout(tick, nextDelay());
    }

    function schedule(delay) {
      clearTimer();
      if (state !== "playing") return;
      timer = window.setTimeout(tick, delay);
    }

    function play(reset, withVoice, synced) {
      clearTimer();
      voiceMode = withVoice;
      externalSync = synced === true;
      state = "playing";
      render(reset ? 0 : displayed, true);
      if (!externalSync) schedule(0);
    }

    function pause() {
      clearTimer();
      state = "paused";
      render(displayed, true);
    }

    function resume() {
      if (state !== "paused") return;
      state = "playing";
      if (!externalSync) schedule(0);
    }

    function sync(charIndex) {
      if (state !== "playing") return;
      clearTimer();
      render(charIndex, true);
      if (displayed >= fullChars.length) finish();
      else if (!externalSync) schedule(nextDelay());
    }

    play(true, false, false);

    return {
      restart: function (synced) {
        play(true, true, synced === true);
      },
      pause: pause,
      resume: resume,
      sync: sync,
      finish: finish,
    };
  }

  // ---------- 主页个人介绍原声播放 ----------
  function initIntroVoice(typewriter) {
    const controls = document.querySelector("[data-voice-controls]");
    const group = document.querySelector("[data-typewriter-group]");
    if (!controls || !group) return;

    const toggle = controls.querySelector("[data-voice-toggle]");
    const stopButton = controls.querySelector("[data-voice-stop]");
    const label = controls.querySelector("[data-voice-label]");
    const iconHost = controls.querySelector("[data-voice-icon]");
    const status = controls.querySelector("[data-voice-status]");
    const audio = controls.querySelector("[data-voice-audio]");
    const video = document.querySelector("[data-portrait-video]");
    if (!audio) return;

    const text = Array.from(group.querySelectorAll("[data-typewriter]"))
      .map(function (el) {
        return el.getAttribute("aria-label") || el.textContent;
      })
      .join("\n");
    const totalChars = Array.from(text).length;
    const fallbackDuration = Number(audio.getAttribute("data-duration")) || 0;
    const pauseTypewriter = typewriter && typewriter.pause;
    const resumeTypewriter = typewriter && typewriter.resume;
    let state = "idle";
    let frame = null;
    let lastCharIndex = -1;
    let playbackId = 0;

    function setState(nextState, message) {
      state = nextState;
      const active = state === "playing" || state === "starting";
      label.textContent = active ? "暂停朗读" : state === "paused" ? "继续朗读" : "播放介绍";
      iconHost.innerHTML = icon(active ? "pause" : "play");
      toggle.setAttribute("aria-pressed", String(active));
      stopButton.disabled = state === "idle";
      status.textContent =
        message ||
        (state === "starting"
          ? "正在准备原声，文字将同步显示"
          : state === "playing"
            ? "正在播放原声，文字同步显示"
            : state === "paused"
              ? "原声与文字已暂停"
              : "点击播放，收听原声介绍");
    }

    function clearFrame() {
      if (frame === null) return;
      window.cancelAnimationFrame(frame);
      frame = null;
    }

    function getDuration() {
      return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : fallbackDuration;
    }

    function rewind() {
      try {
        audio.currentTime = 0;
      } catch (error) {
        audio.load();
      }
    }

    function pauseVideo() {
      if (video && !video.paused) video.pause();
    }

    function syncVideo(requestId) {
      if (!video || !video.paused || requestId !== playbackId || state !== "playing" || audio.paused) return;
      video.autoplay = false;
      try {
        const playback = video.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch(function () {
            if ((state === "starting" || state === "playing") && requestId === playbackId) pause();
          });
        }
      } catch (error) {
        pause();
      }
    }

    function complete(message) {
      playbackId += 1;
      clearFrame();
      audio.pause();
      pauseVideo();
      if (typewriter) typewriter.finish();
      setState("idle", message);
    }

    function syncText(requestId) {
      frame = null;
      if (requestId !== playbackId || state !== "playing") return;
      const duration = getDuration();
      if (duration > 0) {
        const charIndex = Math.max(
          0,
          Math.min(totalChars, Math.floor((audio.currentTime / duration) * totalChars))
        );
        if (charIndex !== lastCharIndex) {
          lastCharIndex = charIndex;
          if (typewriter) typewriter.sync(charIndex);
        }
        if (audio.currentTime >= duration - 0.03) {
          complete("个人介绍播放完毕");
          return;
        }
      }
      frame = window.requestAnimationFrame(function () {
        syncText(requestId);
      });
    }

    function removeAutoPlayUnlock() {
      document.removeEventListener("pointerdown", unlockAutoPlay);
      document.removeEventListener("keydown", unlockAutoPlay);
    }

    function unlockAutoPlay(event) {
      if (event.target instanceof Element && event.target.closest("[data-voice-controls]")) return;
      removeAutoPlayUnlock();
      if (state === "idle") start();
    }

    function waitForAutoPlay() {
      complete("浏览器需交互后播放，点击页面任意位置收听");
      rewind();
      lastCharIndex = -1;
      document.addEventListener("pointerdown", unlockAutoPlay);
      document.addEventListener("keydown", unlockAutoPlay);
    }

    function handlePlayError(error, isAutoPlay, requestId, resuming) {
      if (requestId !== playbackId || state !== "starting") return;
      if (isAutoPlay && error && error.name === "NotAllowedError") {
        waitForAutoPlay();
        return;
      }
      if (resuming) {
        playbackId += 1;
        audio.pause();
        pauseVideo();
        if (typewriter) pauseTypewriter.call(typewriter);
        setState("paused", "录音未能继续，请再次点击继续朗读");
        return;
      }
      complete("录音播放失败，请重试");
    }

    function pause() {
      if (state !== "playing" && state !== "starting") return;
      playbackId += 1;
      setState("paused");
      clearFrame();
      audio.pause();
      pauseVideo();
      if (typewriter) pauseTypewriter.call(typewriter);
    }

    function stop() {
      playbackId += 1;
      removeAutoPlayUnlock();
      clearFrame();
      audio.pause();
      pauseVideo();
      rewind();
      if (video) {
        video.loop = true;
        video.currentTime = 0;
      }
      lastCharIndex = -1;
      if (typewriter) typewriter.finish();
      setState("idle");
    }

    function beginPlayback(requestId, resuming) {
      if (requestId !== playbackId || state !== "starting" || audio.paused) return;
      if (resuming && typewriter) resumeTypewriter.call(typewriter);
      setState("playing");
      syncVideo(requestId);
      syncText(requestId);
    }

    function start(isAutoPlay) {
      if (state === "playing" || state === "starting") return;
      const resuming = state === "paused";
      const requestId = ++playbackId;
      removeAutoPlayUnlock();
      clearFrame();
      pauseVideo();
      if (video) video.loop = !resuming;
      if (!resuming) {
        rewind();
        lastCharIndex = -1;
        if (typewriter) typewriter.restart(true);
      }
      setState("starting");

      let playback;
      try {
        playback = audio.play();
      } catch (error) {
        handlePlayError(error, isAutoPlay, requestId, resuming);
        return;
      }
      if (playback && typeof playback.then === "function") {
        playback
          .then(function () {
            beginPlayback(requestId, resuming);
          })
          .catch(function (error) {
            handlePlayError(error, isAutoPlay, requestId, resuming);
          });
      } else {
        beginPlayback(requestId, resuming);
      }
    }

    toggle.addEventListener("click", function () {
      if (state === "playing" || state === "starting") {
        pause();
      } else {
        start();
      }
    });
    stopButton.addEventListener("click", stop);
    audio.addEventListener("pause", function () {
      if ((state === "playing" || state === "starting") && audio.paused) pause();
    });
    ["waiting", "stalled", "seeking"].forEach(function (eventName) {
      audio.addEventListener(eventName, pauseVideo);
    });
    audio.addEventListener("playing", function () {
      if (state === "playing") syncVideo(playbackId);
    });
    audio.addEventListener("ended", function () {
      if (state === "playing" || state === "starting") complete("个人介绍播放完毕");
    });
    audio.addEventListener("error", function () {
      if (state !== "idle") complete("录音播放失败，请重试");
    });
    if (video) {
      video.autoplay = false;
      video.loop = true;
      video.addEventListener("loadedmetadata", function () {
        if (state === "playing") syncVideo(playbackId);
      });
    }
    setState("idle");
  }

  // ---------- 首页「能力检索」过滤精选项目 ----------
  function initHeroSearch() {
    const input = document.getElementById("searchInput");
    const cards = document.querySelectorAll("[data-project-card]");
    if (!input || !cards.length) return;

    const apply = function (kw) {
      const q = kw.trim().toLowerCase();
      let hit = 0;
      cards.forEach(function (card) {
        const hay = (card.getAttribute("data-search") || "").toLowerCase();
        const match = !q || hay.indexOf(q) >= 0;
        card.classList.toggle("dimmed", !match);
        if (match) hit++;
      });
      return hit;
    };

    input.addEventListener("input", function () {
      apply(input.value);
    });

    const featured = document.getElementById("featured");

    function searchAndScroll(kw) {
      if (!kw.trim()) return;
      const hit = apply(kw);
      if (hit === 0) {
        // 首页精选未命中，跳转到完整项目列表
        window.location.hash = "#projects";
        return;
      }
      if (featured) {
        featured.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    const submit = document.getElementById("searchSubmit");
    if (submit) {
      submit.addEventListener("click", function () {
        searchAndScroll(input.value);
      });
    }

    const chips = document.querySelectorAll("[data-chip]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const kw = chip.getAttribute("data-chip") || "";
        input.value = kw;
        searchAndScroll(kw);
      });
    });
  }

  // ---------- 项目列表页筛选 ----------
  function initFilter() {
    const bar = document.getElementById("filterBar");
    if (!bar) return;
    const cards = document.querySelectorAll("[data-project-card]");
    const empty = document.getElementById("emptyState");
    const clearBtn = document.getElementById("filterClear");

    bar.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      bar.querySelectorAll("[data-filter]").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      applyFilter(btn.getAttribute("data-filter"));
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        bar.querySelectorAll("[data-filter]").forEach(function (b) {
          b.classList.remove("active");
        });
        bar.querySelector('[data-filter="all"]').classList.add("active");
        applyFilter("all");
      });
    }

    function applyFilter(cat) {
      let visible = 0;
      cards.forEach(function (card) {
        const c = card.getAttribute("data-category");
        const show = cat === "all" || c === cat;
        card.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (empty) empty.style.display = visible ? "none" : "";
    }

    // 支持 URL 参数 ?cat=
    const params = new URLSearchParams(window.location.search);
    const initCat = params.get("cat");
    if (initCat) {
      const target = bar.querySelector('[data-filter="' + initCat + '"]');
      if (target) target.click();
    }
  }

  // ---------- 项目详情页渲染（hash 路由：#project/项目slug） ----------
  function renderDetail(root, slug) {
    const project = PROJECTS.find(function (p) {
      return p.slug === slug;
    });
    if (!project) {
      root.innerHTML =
        '<div class="empty-state"><h3>未找到该项目</h3><p>该案例不存在或链接有误。</p><a class="btn btn-primary" href="#projects" data-route="projects">返回项目列表</a></div>';
      injectIcons(root);
      return;
    }

    document.title = project.title + " · 项目案例 | 陈琪 · 产品经理";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", project.summary);

    const tagsHtml = project.tags
      .map(function (t) {
        return '<span class="meta">' + t + "</span>";
      })
      .join("");

    const overview = [
      { k: "所属公司", v: project.company },
      { k: "项目类型", v: project.category },
      { k: "负责角色", v: project.role },
      project.period ? { k: "项目周期", v: project.period } : null,
    ]
      .filter(Boolean)
      .map(function (kv) {
        return '<span class="kv">' + kv.k + "：<b>" + kv.v + "</b></span>";
      })
      .join("");

    const modulesHtml = project.modules.length
      ? '<ul class="module-list">' +
        project.modules
          .map(function (m) {
            return "<li>" + m + "</li>";
          })
          .join("") +
        "</ul>"
      : "";

    const respHtml = project.responsibilities.length
      ? '<ol class="responsibility-list">' +
        project.responsibilities
          .map(function (item, index) {
            return (
              '<li class="responsibility-item"><span class="num">' +
              String(index + 1).padStart(2, "0") +
              "</span><div><h3>" +
              item.title +
              "</h3><p>" +
              item.text +
              "</p></div></li>"
            );
          })
          .join("") +
        "</ol>"
      : '<p>产品经理，负责需求调研、业务梳理、方案设计与项目落地。</p>';

    const flowHtml = project.flow
      ? '<div class="flow-box">' +
        project.flow
          .split("→")
          .map(function (s, i, arr) {
            const step =
              '<span class="step">' + s.trim() + "</span>";
            return i < arr.length - 1
              ? step + '<span class="arrow">→</span>'
              : step;
          })
          .join("") +
        "</div>"
      : "";

    const mechanismsHtml = project.mechanisms.length
      ? '<div class="flow-box">' +
        project.mechanisms
          .map(function (m) {
            return '<span class="step">' + m + "</span>";
          })
          .join("") +
        "</div>"
      : "";

    let outcomesHtml = project.outcomes.length
      ? '<div class="outcome-grid">' +
        project.outcomes
          .map(function (o) {
            return (
              '<div class="outcome-item"><div class="v">' +
              o.metric +
              '</div><div class="l">' +
              o.label +
              "</div></div>"
            );
          })
          .join("") +
        "</div>"
      : '<p class="outcome-note">' + project.resultText + "</p>";
    if (project.outcomeNote) {
      outcomesHtml += '<p class="outcome-note">' + project.outcomeNote + "</p>";
    }

    const hasSolution = Boolean(modulesHtml || flowHtml || mechanismsHtml);
    const resultNumber = hasSolution ? "04" : "03";
    const relatedNumber = hasSolution ? "05" : "04";

    const related = PROJECTS.filter(function (p) {
      return p.slug !== project.slug && p.category === project.category;
    })
      .concat(
        PROJECTS.filter(function (p) {
          return p.slug !== project.slug && p.category !== project.category;
        })
      )
      .slice(0, 3)
      .map(projectCardHTML)
      .join("");

    root.innerHTML =
      '<div class="container">' +
      '<div class="breadcrumb"><a href="#home" data-route="home">首页</a><span class="sep">/</span><a href="#projects" data-route="projects">项目案例</a><span class="sep">/</span>' +
      project.title +
      "</div>" +
      '<div class="detail-title">' +
      "<h1>" +
      project.title +
      "</h1>" +
      '<div class="detail-meta"><span class="meta accent">' +
      project.category +
      "</span>" +
      tagsHtml +
      "</div>" +
      '<p style="color:var(--text-2);max-width:720px;">' +
      project.summary +
      "</p></div>" +
      '<div class="detail-overview">' +
      overview +
      "</div>" +
      '<div class="detail-section"><h2><span class="num">01</span>项目背景</h2><p>' +
      project.background +
      "</p></div>" +
      '<div class="detail-section"><h2><span class="num">02</span>项目职责</h2>' +
      respHtml +
      "</div>" +
      (hasSolution
        ? '<div class="detail-section"><h2><span class="num">03</span>方案设计</h2>' +
          modulesHtml +
          flowHtml +
          mechanismsHtml +
          "</div>"
        : "") +
      '<div class="detail-section"><h2><span class="num">' +
      resultNumber +
      '</span>项目成果</h2>' +
      outcomesHtml +
      "</div>" +
      '<div class="detail-section"><h2><span class="num">' +
      relatedNumber +
      '</span>延伸阅读</h2><div class="projects-grid" style="margin-top:16px;">' +
      related +
      "</div></div>" +
      '<div style="margin-top:32px;"><a class="btn btn-ghost" href="#projects" data-route="projects">返回项目列表</a> <a class="btn btn-primary" data-resume-dl style="margin-left:12px;"><span data-icon="download"></span>下载简历</a></div>' +
      "</div>";

    injectIcons(root);
    reinitReveal(root);
    initResumeButtons(root);
  }

  // ---------- 项目卡片渲染 ----------
  function cardResult(p) {
    if (p.cardResult) return p.cardResult;
    if (p.outcomes.length) {
      return p.outcomes[0].metric + " · " + p.outcomes[0].label;
    }
    return p.resultText;
  }

  function projectCardHTML(p) {
    const tags = p.tags
      .map(function (t) {
        return '<span class="tag">' + t + "</span>";
      })
      .join("");
    const search = [p.title, p.titleEn, p.category, p.summary, p.resultText]
      .concat(p.tags, p.keywords)
      .join(" ")
      .toLowerCase();
    const cover = p.image
      ? '<img class="project-image" src="' + p.image + '" alt="' + p.title + '项目封面" loading="lazy">'
      : '<div class="grad" style="background:' + p.grad + '"></div><div class="cover-grid"></div>';
    return (
      '<a class="project-card" data-project-card data-category="' +
      p.category +
      '" data-search="' +
      search +
      '" href="#project/' +
      p.slug +
      '">' +
      '<div class="project-cover">' +
      cover +
      '<span class="cat">' +
      p.category +
      '</span><span class="cover-en">' +
      p.titleEn +
      "</span></div>" +
      '<div class="project-body"><h3>' +
      p.title +
      "</h3>" +
      '<p class="summary">' +
      p.summary +
      "</p>" +
      '<div class="project-tags">' +
      tags +
      "</div>" +
      '<div class="project-result">' +
      icon("check") +
      "<span>" +
      cardResult(p) +
      "</span></div>" +
      '<span class="project-link">查看项目 ' +
      icon("arrow") +
      "</span></div></a>"
    );
  }

  function initProjectGrids() {
    const featuredGrid = document.getElementById("featuredGrid");
    if (featuredGrid) {
      featuredGrid.innerHTML = FEATURED.map(projectCardHTML).join("");
    }
    const projectsGrid = document.getElementById("projectsGrid");
    if (projectsGrid) {
      const list = PROJECTS.slice().sort(function (a, b) {
        return a.order - b.order;
      });
      projectsGrid.innerHTML = list.map(projectCardHTML).join("");
    }
  }

  // ---------- 单页分屏滑动 ----------
  function initPageFlow() {
    const track = document.getElementById("flowTrack");
    const panels = Array.from(document.querySelectorAll("[data-flow-panel]"));
    if (!track || panels.length < 2) return;

    const EDGE_TOLERANCE = 3;
    const TOUCH_THRESHOLD = 56;
    const WHEEL_GESTURE_TIMEOUT = 180;
    const ANIMATION_DURATION = 720;
    const header = document.getElementById("siteHeader");
    const navLinks = document.querySelectorAll(".nav-links [data-route], .mobile-menu [data-route]");
    const routeLinks = document.querySelectorAll("a[data-route]");
    const detailRoot = document.getElementById("projectDetail");
    const status = document.getElementById("flowStatus");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentIndex = 0;
    let animating = false;
    let animationTimer = null;
    let lastWheelAt = 0;
    let wheelDirection = 0;
    let wheelGestureCanNavigate = false;
    let touchStartY = null;
    let touchStartAtTop = false;
    let touchStartAtBottom = false;
    let touchStartScroll = 0;

    function detailPanel() {
      return panels.find(function (panel) {
        return panel.getAttribute("data-route") === "project";
      });
    }

    // 解析 hash：#project/xxx 映射到 project 面板并渲染对应项目；未知面板 hash 回退到主页
    function indexFromHash() {
      const hash = window.location.hash.slice(1);
      const detail = detailPanel();
      if (detail && hash.indexOf("project/") === 0) {
        renderDetail(detailRoot, hash.slice("project/".length));
        return panels.indexOf(detail);
      }
      const index = panels.findIndex(function (panel) {
        return panel.getAttribute("data-route") === hash;
      });
      return index >= 0 ? index : 0;
    }

    function updateHeader() {
      if (!header) return;
      const panel = panels[currentIndex];
      header.classList.toggle("scrolled", currentIndex > 0 || panel.scrollTop > 40);
    }

    function updatePanels() {
      panels.forEach(function (panel, index) {
        const active = index === currentIndex;
        panel.classList.toggle("active", active);
        panel.setAttribute("aria-hidden", String(!active));
        // 不设置 inert 属性：微信内置浏览器 / 旧 X5 内核对 inert 支持不一致，
        // 会导致非激活面板连同整个页面都点不动；改由 CSS 的 pointer-events 控制
        panel.removeAttribute("inert");
      });
      const route = panels[currentIndex].getAttribute("data-route");
      navLinks.forEach(function (link) {
        const active = link.getAttribute("data-route") === route;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      // 项目详情面板的标题由 renderDetail 按具体项目设置，这里仅在非详情场景覆盖
      if (route !== "project") {
        document.title = panels[currentIndex].getAttribute("data-title") || document.title;
      }
      if (status) status.textContent = "已进入" + panels[currentIndex].getAttribute("aria-label");
      updateHeader();
    }

    // 以实际面板高度为准（面板用 100dvh，移动端地址栏伸缩时与 innerHeight 不一致，
    // 用 innerHeight 会导致翻页错位、露出相邻页面）
    function panelHeight() {
      const panel = panels[currentIndex] || panels[0];
      return (panel && panel.clientHeight) || window.innerHeight;
    }

    function setPosition(animate) {
      track.classList.toggle("no-motion", !animate || motionQuery.matches);
      const step = panelHeight();
      track.style.transform = "translate3d(0," + -currentIndex * step + "px,0)";
    }

    function finishAnimation() {
      window.clearTimeout(animationTimer);
      animationTimer = null;
      animating = false;
      wheelGestureCanNavigate = false;
      updateHeader();
    }

    function goTo(index, updateHistory) {
      if (index < 0 || index >= panels.length || index === currentIndex || animating) return false;
      window.clearTimeout(animationTimer);
      currentIndex = index;
      animating = true;
      setPosition(true);
      updatePanels();
      const route = panels[currentIndex].getAttribute("data-route");
      const stateSlug = window.history.state && window.history.state.slug;
      const targetHash = route === "project" ? "#project/" + (stateSlug || "") : "#" + route;
      if (updateHistory && window.location.hash !== targetHash) {
        window.history.pushState({ route: route, slug: stateSlug || null }, "", targetHash);
      }
      if (motionQuery.matches) finishAnimation();
      else animationTimer = window.setTimeout(finishAnimation, ANIMATION_DURATION + 80);
      return true;
    }

    function getScrollState() {
      const panel = panels[currentIndex];
      const maxScroll = Math.max(0, panel.scrollHeight - panel.clientHeight);
      return {
        atTop: panel.scrollTop <= EDGE_TOLERANCE,
        atBottom: panel.scrollTop >= maxScroll - EDGE_TOLERANCE,
      };
    }

    function shouldIgnoreTarget(target) {
      const menu = document.getElementById("mobileMenu");
      if (menu && menu.classList.contains("open")) return true;
      return Boolean(
        target &&
          target.nodeType === 1 &&
          target.closest('input, textarea, select, [contenteditable="true"]')
      );
    }

    // 滚动切换时跳过「项目详情」面板（它只在点击具体项目卡片时进入，避免出现空白页）
    function nextScrollIndex(fromIndex, direction) {
      let index = fromIndex + direction;
      while (index >= 0 && index < panels.length) {
        const panel = panels[index];
        const route = panel.getAttribute("data-route");
        if (route === "project") {
          // 详情面板为空时跳过的同时，若当前正处于详情面板则允许滑出
          index += direction;
          continue;
        }
        return index;
      }
      return -1;
    }

    function navigate(direction) {
      if (animating) return false;
      const state = getScrollState();
      const targetIndex =
        direction > 0 && state.atBottom
          ? nextScrollIndex(currentIndex, 1)
          : direction < 0 && state.atTop
            ? nextScrollIndex(currentIndex, -1)
            : currentIndex;
      if (targetIndex < 0) return false;
      return goTo(targetIndex, true);
    }

    routeLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const route = link.getAttribute("data-route");
        const index = panels.findIndex(function (panel) {
          return panel.getAttribute("data-route") === route;
        });
        if (index < 0) return;
        event.preventDefault();
        goTo(index, true);
      });
    });

    // 项目卡片 / 面包屑 / 延伸阅读等动态链接：点击 #project/xxx 时渲染对应详情
    document.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target && event.target.closest ? event.target.closest('a[href^="#project/"]') : null;
      if (!link) return;
      const detail = detailPanel();
      if (!detail) return;
      event.preventDefault();
      const slug = link.getAttribute("href").slice("#project/".length);
      renderDetail(detailRoot, slug);
      detail.scrollTop = 0;
      const index = panels.indexOf(detail);
      if (index === currentIndex) {
        window.history.pushState({ route: "project", slug: slug }, "", "#project/" + slug);
        updatePanels();
      } else {
        goTo(index, true);
        window.history.replaceState({ route: "project", slug: slug }, "", "#project/" + slug);
      }
    });

    panels.forEach(function (panel, index) {
      panel.addEventListener(
        "scroll",
        function () {
          if (index === currentIndex) updateHeader();
        },
        { passive: true }
      );
    });

    window.addEventListener(
      "wheel",
      function (event) {
        if (animating) {
          event.preventDefault();
          return;
        }
        if (
          event.defaultPrevented ||
          event.ctrlKey ||
          Math.abs(event.deltaY) < 4 ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          shouldIgnoreTarget(event.target)
        ) {
          return;
        }

        const now = Date.now();
        const direction = event.deltaY > 0 ? 1 : -1;
        const isNewGesture = now - lastWheelAt > WHEEL_GESTURE_TIMEOUT || direction !== wheelDirection;
        if (isNewGesture) {
          const state = getScrollState();
          wheelGestureCanNavigate = direction > 0 ? state.atBottom : state.atTop;
          wheelDirection = direction;
        }
        lastWheelAt = now;

        if (wheelGestureCanNavigate && navigate(direction)) event.preventDefault();
      },
      { passive: false }
    );

    document.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches.length !== 1 || shouldIgnoreTarget(event.target) || animating) {
          touchStartY = null;
          return;
        }
        const state = getScrollState();
        touchStartY = event.touches[0].clientY;
        touchStartAtTop = state.atTop;
        touchStartAtBottom = state.atBottom;
        touchStartScroll = panels[currentIndex].scrollTop;
      },
      { passive: true }
    );

    document.addEventListener(
      "touchend",
      function (event) {
        if (touchStartY === null || event.changedTouches.length !== 1) return;
        const distance = touchStartY - event.changedTouches[0].clientY;
        touchStartY = null;
        if (Math.abs(distance) < TOUCH_THRESHOLD) return;

        // 本次触摸期间如果面板发生了滚动，说明用户在滚动长内容，不触发翻页
        const panel = panels[currentIndex];
        if (Math.abs(panel.scrollTop - touchStartScroll) > EDGE_TOLERANCE) return;

        // 翻页方向必须与触摸滑动方向一致，且当前已到达对应边缘
        const wantDown = distance > 0;
        const canFlipDown = wantDown && touchStartAtBottom;
        const canFlipUp = !wantDown && touchStartAtTop;
        if (canFlipDown || canFlipUp) navigate(distance);
      },
      { passive: true }
    );

    document.addEventListener("touchcancel", function () {
      touchStartY = null;
    });

    function syncWithHash() {
      goTo(indexFromHash(), false);
    }
    window.addEventListener("popstate", syncWithHash);
    window.addEventListener("hashchange", syncWithHash);
    // 移动端地址栏伸缩会连续触发多次 resize，做节流重算，避免动画抖动
    let resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        setPosition(false);
        window.requestAnimationFrame(function () {
          track.classList.remove("no-motion");
        });
      }, 60);
    });
    track.addEventListener("transitionend", function (event) {
      if (event.propertyName === "transform") finishAnimation();
    });

    currentIndex = indexFromHash();
    setPosition(false);
    updatePanels();
    const initialRoute = panels[currentIndex].getAttribute("data-route");
    const initialHash =
      initialRoute === "project" && window.location.hash.indexOf("#project/") === 0
        ? window.location.hash
        : "#" + initialRoute;
    window.history.replaceState({ route: initialRoute }, "", initialHash);
    window.requestAnimationFrame(function () {
      track.classList.remove("no-motion");
    });
  }

  // ---------- 初始化 ----------
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("flow-js");
    injectIcons();
    initHeader();
    initPageFlow();
    initProjectGrids();
    initReveal();
    initYear();
    initContact();
    const introTypewriter = initTypewriter();
    initIntroVoice(introTypewriter);
    initHeroSearch();
    initFilter();
  });
})();
