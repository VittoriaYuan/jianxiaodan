/*
  原型调试壳。不进三端页面。

  新的 mock 在自己的脚本里注册一块，收起按钮不用改：

    JDDebug.register({
      id: "conversation",
      render: function (host) {
        host.replaceChildren();
        // 往 host 里画这一块的控件
      }
    });

  数据变了调用 JDDebug.refresh()，每块只重画自己的 host。
*/

(function () {
  var open = true;
  var sections = [];
  var dock = document.getElementById("debug-dock");
  var toggle = document.getElementById("debug-toggle");
  var root = document.getElementById("debug-sections");

  function applyOpen() {
    if (!dock || !toggle) {
      return;
    }
    dock.classList.toggle("debug-dock--collapsed", !open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "收起" : "调试";
  }

  function hostFor(section) {
    var node = root.querySelector('[data-debug-section="' + section.id + '"]');
    if (!node) {
      node = document.createElement("section");
      node.className = "debug-section";
      node.setAttribute("data-debug-section", section.id);
      root.appendChild(node);
    }
    return node;
  }

  function refresh() {
    if (!root) {
      return;
    }
    sections.forEach(function (section) {
      section.render(hostFor(section));
    });
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      open = !open;
      applyOpen();
    });
  }

  applyOpen();

  window.JDDebug = {
    register: function (section) {
      sections.push(section);
      refresh();
    },
    refresh: refresh,
  };
})();
