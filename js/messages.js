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
    if (open) {
      var scroller = chatScreen.querySelector(".chat-body");
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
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

  bindPullToRefresh();
  selectTab("messages");
})();
