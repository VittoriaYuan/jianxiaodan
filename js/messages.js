/*
  消息页交互。
  视图结构在 index.html，不在这里拼 DOM，方便对照着翻成 SwiftUI / Compose。
  新需求要改列表数据时，改 index.html 里的 ConversationCell，或监听 jd-action。
*/

(function () {
  var screen = document.querySelector(".screen");
  var panels = document.querySelectorAll("[data-panel]");
  var tabs = document.querySelectorAll("[data-tab]");
  var title = document.querySelector(".nav-bar__title");
  var service = document.querySelector("[data-action='service']");

  var titles = {
    home: "首页",
    consult: "心理咨询",
    course: "课程",
    messages: "消息",
    me: "我的",
  };

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent("jd-action", { detail: { name: name, detail: detail } }));
  }

  function setChatOpen(open) {
    var chatScreen = document.getElementById("chat-screen");
    var screenBody = document.querySelector(".screen-body");
    var tabBar = document.querySelector(".tab-bar");
    if (!chatScreen) {
      return;
    }
    chatScreen.hidden = !open;
    if (screen) {
      screen.classList.toggle("screen--chat", open);
    }
    if (screenBody) {
      screenBody.hidden = open;
    }
    if (tabBar) {
      tabBar.hidden = open;
    }
    if (!open) {
      closeMediaViewer();
      pauseChatVideos();
      setArticleOpen(false);
      setDiscussOpen(false);
      setOverlay("course-screen", false);
      setOverlay("consult-screen", false);
      setOverlay("activity-screen", false);
    }
    if (open) {
      var scroller = chatScreen.querySelector(".chat-body");
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
  }

  function setArticleOpen(open) {
    var article = document.getElementById("article-screen");
    if (!article) {
      return;
    }
    article.hidden = !open;
    if (open) {
      var scroller = article.querySelector(".article-body");
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
  }

  function setOverlay(id, open) {
    var node = document.getElementById(id);
    if (!node) {
      return;
    }
    node.hidden = !open;
    if (open) {
      var scroller = node.querySelector(".article-body");
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
  }

  function setDiscussOpen(open) {
    var discuss = document.getElementById("discuss-screen");
    if (!discuss) {
      return;
    }
    discuss.hidden = !open;
    if (open) {
      var scroller = discuss.querySelector(".article-body");
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
  }

  function pauseChatVideos() {
    document.querySelectorAll(".im-card__video video").forEach(function (video) {
      video.pause();
    });
  }

  function bindChatVideos() {
    var scroller = document.querySelector(".chat-body");
    var videos = Array.prototype.slice.call(document.querySelectorAll(".im-card__video video"));
    if (!scroller || !videos.length || !("IntersectionObserver" in window)) {
      return;
    }
    var ratios = new WeakMap();
    function sync() {
      var active = null;
      var best = 0.6;
      videos.forEach(function (video) {
        var ratio = ratios.get(video) || 0;
        if (ratio >= best) {
          best = ratio;
          active = video;
        }
      });
      videos.forEach(function (video) {
        if (video.closest("#media-viewer")) {
          return;
        }
        if (video === active) {
          var pending = video.play();
          if (pending && pending.catch) {
            pending.catch(function () {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      });
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      sync();
    }, { root: scroller, threshold: [0, 0.25, 0.5, 0.6, 0.75, 1] });
    videos.forEach(function (video) {
      observer.observe(video);
      video.addEventListener("play", function () {
        video.parentElement.classList.add("is-playing");
      });
      video.addEventListener("pause", function () {
        video.parentElement.classList.remove("is-playing");
      });
    });
  }

  function selectTab(id) {
    setChatOpen(false);
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-tab") === id;
      tab.classList.toggle("tab-item--selected", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      var icon = tab.querySelector("[data-icon]");
      if (icon) {
        icon.hidden = on;
      }
      var iconOn = tab.querySelector("[data-icon-on]");
      if (iconOn) {
        iconOn.hidden = !on;
      }
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== id;
    });

    if (title) {
      title.textContent = titles[id] || "";
    }
    if (service) {
      service.hidden = id !== "messages";
    }
    screen.setAttribute("data-screen", id);
    emit("select-tab", id);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectTab(tab.getAttribute("data-tab"));
    });
  });

  document.addEventListener("click", function (event) {
    var node = event.target.closest("[data-action]");
    if (!node) {
      return;
    }
    var action = node.getAttribute("data-action");
    var id = node.getAttribute("data-id") || "";
    if (action === "back-chat") {
      setChatOpen(false);
    }
    if (action === "open-article") {
      setArticleOpen(true);
    }
    if (action === "back-article") {
      setArticleOpen(false);
    }
    if (action === "open-discuss") {
      setDiscussOpen(true);
    }
    if (action === "back-discuss") {
      setDiscussOpen(false);
    }
    if (action === "open-course") {
      setOverlay("course-screen", true);
    }
    if (action === "back-course") {
      setOverlay("course-screen", false);
    }
    if (action === "open-consult") {
      setOverlay("consult-screen", true);
    }
    if (action === "open-activity") {
      setOverlay("activity-screen", true);
    }
    if (action === "back-activity") {
      setOverlay("activity-screen", false);
    }
    if (action === "back-consult") {
      setOverlay("consult-screen", false);
    }
    if (id === "jianxiaodan" && (action === "open-conversation" || action === "open-quick")) {
      setChatOpen(true);
    }
    emit(action, { id: id });
  });

  function bindPullToRefresh() {
    var body = document.querySelector(".screen-body");
    var row = document.getElementById("refresh-row");
    var spinner = row ? row.querySelector(".refresh-spinner") : null;
    if (!body || !row || !spinner) {
      return;
    }

    var tracking = false;
    var startY = 0;
    var pull = 0;
    var loading = false;
    var suppressClick = false;
    var maxPull = 64;
    var rest = 44;
    var threshold = 48;

    function paint(height, spinning) {
      row.style.height = height + "px";
      row.classList.toggle("refresh-row--loading", spinning);
      if (spinning) {
        spinner.style.opacity = "1";
        spinner.style.transform = "";
        return;
      }
      spinner.style.opacity = String(Math.min(height / 28, 1));
      spinner.style.transform = "rotate(" + height * 4 + "deg)";
    }

    body.addEventListener("pointerdown", function (event) {
      if (loading || event.button !== 0) {
        return;
      }
      if (body.scrollTop > 0 || screen.getAttribute("data-screen") !== "messages") {
        return;
      }
      tracking = true;
      startY = event.clientY;
      pull = 0;
      row.classList.remove("refresh-row--settle");
    });

    body.addEventListener("pointermove", function (event) {
      if (!tracking || loading) {
        return;
      }
      var dy = event.clientY - startY;
      if (dy < 8 || body.scrollTop > 0) {
        if (pull) {
          pull = 0;
          paint(0, false);
        }
        return;
      }
      pull = Math.min((dy - 8) * 0.45, maxPull);
      paint(pull, false);
      if (event.cancelable) {
        event.preventDefault();
      }
    }, { passive: false });

    function endPull() {
      if (!tracking) {
        return;
      }
      tracking = false;
      if (pull >= threshold) {
        suppressClick = true;
        loading = true;
        row.classList.add("refresh-row--settle");
        paint(rest, true);
        window.setTimeout(function () {
          loading = false;
          row.classList.add("refresh-row--settle");
          paint(0, false);
        }, 800);
      } else if (pull > 0) {
        suppressClick = true;
        row.classList.add("refresh-row--settle");
        paint(0, false);
      }
      pull = 0;
    }

    body.addEventListener("pointerup", endPull);
    body.addEventListener("pointercancel", endPull);

    body.addEventListener("click", function (event) {
      if (!suppressClick) {
        return;
      }
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);
  }

  var closeMediaViewer = function () {};

  function bindMediaViewer() {
    var viewer = document.getElementById("media-viewer");
    var count = viewer.querySelector(".media-viewer__count");
    var track = viewer.querySelector(".media-viewer__track");
    var slot = viewer.querySelector(".media-viewer__video-slot");
    var chat = document.querySelector(".chat-body");
    var photos = [];
    var index = 0;
    var mode = "";
    var videoHome = null;
    var videoHold = null;
    var videoEl = null;
    var dragX = 0;
    var dragStart = 0;
    var dragging = false;
    var dragged = false;

    function listPhotos(photo) {
      var message = photo.closest(".im-message");
      var selector = photo.closest(".im-ratio") ? ".im-ratio img" : ".im-card__photos img";
      return Array.prototype.slice.call(message.querySelectorAll(selector));
    }

    function updateCount() {
      count.hidden = photos.length < 2;
      if (photos.length > 1) {
        count.textContent = (index + 1) + "/" + photos.length;
      }
    }

    function place(offset, animate) {
      var width = viewer.clientWidth;
      track.style.transition = animate ? "transform 220ms ease" : "none";
      track.style.transform = "translateX(" + ((-index * width) + offset) + "px)";
    }

    function renderTrack() {
      var width = viewer.clientWidth;
      track.innerHTML = "";
      track.style.width = (width * photos.length) + "px";
      photos.forEach(function (photo) {
        var slide = document.createElement("div");
        slide.className = "media-viewer__slide";
        slide.style.width = width + "px";
        var img = document.createElement("img");
        img.src = photo.currentSrc || photo.getAttribute("src");
        img.alt = photo.alt || "";
        slide.appendChild(img);
        track.appendChild(slide);
      });
      track.hidden = false;
    }

    function showPhoto(next) {
      if (!photos.length) {
        return;
      }
      index = Math.max(0, Math.min(next, photos.length - 1));
      slot.hidden = true;
      viewer.hidden = false;
      renderTrack();
      updateCount();
      mode = "photo";
      place(0, false);
    }

    function showVideo(video) {
      videoHome = video.parentElement;
      videoEl = video;
      var box = video.getBoundingClientRect();
      videoHold = document.createElement("span");
      videoHold.className = "im-card__video-hold";
      videoHold.style.width = box.width + "px";
      videoHold.style.height = box.height + "px";
      videoHome.insertBefore(videoHold, video);
      videoHome.classList.remove("is-playing");
      slot.hidden = false;
      slot.appendChild(video);
      track.hidden = true;
      count.hidden = true;
      mode = "video";
      viewer.hidden = false;
      var pending = video.play();
      if (pending && pending.catch) {
        pending.catch(function () {});
      }
    }

    function close() {
      if (mode === "video" && videoEl && videoHome) {
        videoHome.appendChild(videoEl);
        if (!videoEl.paused) {
          videoHome.classList.add("is-playing");
        }
        if (videoHold) {
          videoHold.remove();
        }
      }
      videoEl = null;
      videoHome = null;
      videoHold = null;
      mode = "";
      track.style.transform = "";
      viewer.hidden = true;
    }

    closeMediaViewer = close;

    chat.addEventListener("click", function (event) {
      var photo = event.target.closest(".im-card__photos img, .im-ratio img");
      if (photo) {
        photos = listPhotos(photo);
        showPhoto(photos.indexOf(photo));
        return;
      }
      var box = event.target.closest(".im-card__video");
      if (!box) {
        return;
      }
      var video = box.querySelector("video");
      if (video) {
        showVideo(video);
      }
    });

    viewer.addEventListener("click", function (event) {
      if (dragged) {
        dragged = false;
        return;
      }
      if (event.target.closest(".media-viewer__slide img, .media-viewer__video-slot")) {
        return;
      }
      close();
    });

    viewer.addEventListener("pointerdown", function (event) {
      if (mode !== "photo" || photos.length < 2 || event.button !== 0) {
        return;
      }
      dragging = true;
      dragged = false;
      dragStart = event.clientX;
      dragX = 0;
      if (viewer.setPointerCapture) {
        viewer.setPointerCapture(event.pointerId);
      }
    });

    viewer.addEventListener("pointermove", function (event) {
      if (!dragging) {
        return;
      }
      dragX = event.clientX - dragStart;
      if (Math.abs(dragX) > 8) {
        dragged = true;
      }
      var offset = dragX;
      if ((index === 0 && dragX > 0) || (index === photos.length - 1 && dragX < 0)) {
        offset = dragX * 0.35;
      }
      place(offset, false);
    });

    function endDrag() {
      if (!dragging) {
        return;
      }
      dragging = false;
      if (dragX <= -48 && index < photos.length - 1) {
        index += 1;
      } else if (dragX >= 48 && index > 0) {
        index -= 1;
      }
      place(0, true);
      updateCount();
      dragX = 0;
    }

    viewer.addEventListener("pointerup", endDrag);
    viewer.addEventListener("pointercancel", endDrag);
  }

  function bindProtoNav() {
    var stage = document.querySelector(".stage");
    if (!stage || !screen) {
      return;
    }
    var proto = "front";
    var phase = "1";

    function paint() {
      stage.setAttribute("data-proto", proto);
      screen.setAttribute("data-phase", proto === "front" ? phase : "1");
      document.querySelectorAll("[data-proto-tab]").forEach(function (tab) {
        tab.setAttribute("aria-selected", tab.getAttribute("data-proto-tab") === proto ? "true" : "false");
      });
      document.querySelectorAll("[data-phase-tab]").forEach(function (tab) {
        tab.setAttribute("aria-selected", tab.getAttribute("data-phase-tab") === phase ? "true" : "false");
      });
    }

    stage.addEventListener("click", function (event) {
      var protoTab = event.target.closest("[data-proto-tab]");
      if (protoTab) {
        proto = protoTab.getAttribute("data-proto-tab");
        paint();
        return;
      }
      var phaseTab = event.target.closest("[data-phase-tab]");
      if (phaseTab && proto === "front") {
        phase = phaseTab.getAttribute("data-phase-tab");
        paint();
      }
    });

    paint();
  }

  var messageFilter = "all";
  var messageKinds = [
    ["all", "全部"],
    ["text", "纯文字"],
    ["photo", "图片"],
    ["video", "视频"],
    ["consult", "咨询师卡片"],
    ["course", "课程卡片"],
    ["activity", "H5活动"],
    ["qa", "问答"],
    ["article", "文章"],
  ];

  function applyMessageFilter() {
    document.querySelectorAll(".chat-body .im-message").forEach(function (message) {
      var kind = message.getAttribute("data-kind");
      message.hidden = messageFilter !== "all" && kind !== messageFilter;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.JDDebug) {
      return;
    }
    JDDebug.register({
      id: "message-kinds",
      render: function (host) {
        host.replaceChildren();
        var title = document.createElement("h2");
        title.className = "debug-panel__title";
        title.textContent = "消息类型";
        var rule = document.createElement("p");
        rule.className = "debug-panel__rule";
        rule.textContent = "只看一种示意。点选后打开简小单会话。";
        var row = document.createElement("div");
        row.className = "debug-presets";
        messageKinds.forEach(function (item) {
          var button = document.createElement("button");
          button.type = "button";
          button.textContent = item[1];
          if (item[0] === messageFilter) {
            button.className = "debug-preset--on";
          }
          button.addEventListener("click", function () {
            messageFilter = item[0];
            applyMessageFilter();
            setChatOpen(true);
            var scroller = document.querySelector(".chat-body");
            if (scroller) {
              scroller.scrollTop = 0;
            }
            JDDebug.refresh();
          });
          row.appendChild(button);
        });
        host.appendChild(title);
        host.appendChild(rule);
        host.appendChild(row);
      },
    });
    var section = document.querySelector('[data-debug-section="message-kinds"]');
    var avatar = document.querySelector('[data-debug-section="jianxiaodan-avatar"]');
    if (section && section.parentElement) {
      section.parentElement.insertBefore(section, section.parentElement.firstChild);
      if (avatar) {
        section.parentElement.insertBefore(avatar, section.nextSibling);
      }
    }
  });

  var standardRatios = [
    [3 / 4, "im-photo--34"],
    [4 / 3, "im-photo--43"],
    [1, "im-photo--11"],
  ];

  function classifyPhoto(img) {
    if (!img.naturalWidth || !img.naturalHeight) {
      return;
    }
    var ratio = img.naturalWidth / img.naturalHeight;
    var matched = standardRatios[0][1];
    var distance = Math.abs(ratio - standardRatios[0][0]);
    standardRatios.forEach(function (item) {
      var gap = Math.abs(ratio - item[0]);
      if (gap < distance) {
        distance = gap;
        matched = item[1];
      }
    });
    img.classList.remove("im-photo--34", "im-photo--43", "im-photo--11", "im-photo--fit");
    img.style.width = "";
    img.classList.add(matched);
  }

  function bindPhotoFit() {
    document.querySelectorAll(".im-card__photos img, .im-ratio img").forEach(function (img) {
      if (img.complete) {
        classifyPhoto(img);
      } else {
        img.addEventListener("load", function () {
          classifyPhoto(img);
        });
      }
    });
  }

  bindPullToRefresh();
  bindChatVideos();
  bindMediaViewer();
  bindPhotoFit();
  bindProtoNav();
  selectTab("messages");
})();
