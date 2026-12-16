/*
  顶部快捷头像。

  排序（三端同一套）：
    1. 有未读消息的排在前面
    2. 同一组里，lastMessageAt 越新越靠前

  改 mock：改 EXAMPLE，或在调试面板里改未读和时间。
  控制台也可以：JDQuickAvatars.replace([...])
*/

(function () {
  var EXAMPLE = [
    {
      id: "assistant",
      name: "咨询助理",
      avatar: "assets/avatar-freud.png",
      unread: false,
      lastMessageAt: "2025-08-11T09:30:00",
      conversationId: "freud",
    },
    {
      id: "linxiao",
      name: "林晓",
      avatar: "assets/avatar-linxiao.jpg",
      unread: true,
      lastMessageAt: "2024-09-13T18:20:00",
    },
    {
      id: "jianxiaodan",
      name: "简小单",
      avatar: "assets/avatar-jianxiaodan-beret-pink.png",
      unread: true,
      lastMessageAt: "2026-12-15T17:01:00",
      conversationId: "jianxiaodan",
    },
  ];

  var items = EXAMPLE.map(copyItem);

  function copyItem(item) {
    return {
      id: item.id,
      name: item.name,
      avatar: item.avatar,
      unread: Boolean(item.unread),
      lastMessageAt: item.lastMessageAt,
      conversationId: item.conversationId || "",
    };
  }

  var PROTOTYPE_TODAY = "2026-12-15";

  function formatListTime(iso) {
    var date = new Date(iso);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    var pad = function (n) {
      return String(n).padStart(2, "0");
    };
    var day =
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate());
    if (day === PROTOTYPE_TODAY) {
      return pad(date.getHours()) + ":" + pad(date.getMinutes());
    }
    return date.getFullYear() + "/" + pad(date.getMonth() + 1) + "/" + pad(date.getDate());
  }

  function syncPinnedConversations() {
    var list = document.querySelector(".conversation-list");
    if (!list) {
      return;
    }
    items.forEach(function (item) {
      if (!item.conversationId) {
        return;
      }
      var cell = list.querySelector('.conversation-cell[data-id="' + item.conversationId + '"]');
      if (!cell) {
        return;
      }
      var time = cell.querySelector(".conversation-cell__time");
      if (time) {
        time.textContent = formatListTime(item.lastMessageAt);
      }
    });
    var pinned = list.querySelector('.conversation-cell[data-id="freud"]');
    if (pinned && pinned !== list.firstElementChild) {
      list.insertBefore(pinned, list.firstElementChild);
    }
  }

  function sortQuickAvatars(list) {
    return list.slice().sort(function (a, b) {
      if (Boolean(a.unread) !== Boolean(b.unread)) {
        return a.unread ? -1 : 1;
      }
      return Date.parse(b.lastMessageAt) - Date.parse(a.lastMessageAt);
    });
  }

  function toLocalInput(iso) {
    var date = new Date(iso);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    var pad = function (n) {
      return String(n).padStart(2, "0");
    };
    return (
      date.getFullYear() +
      "-" +
      pad(date.getMonth() + 1) +
      "-" +
      pad(date.getDate()) +
      "T" +
      pad(date.getHours()) +
      ":" +
      pad(date.getMinutes())
    );
  }

  function renderRow(sorted) {
    var row = document.getElementById("quick-avatar-row");
    if (!row) {
      return;
    }
    row.replaceChildren();
    sorted.forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "quick-avatar" + (item.unread ? " quick-avatar--unread" : "");
      button.setAttribute("data-action", "open-quick");
      button.setAttribute("data-id", item.id);

      var ring = document.createElement("span");
      ring.className = "quick-avatar__ring";

      var img = document.createElement("img");
      img.className = "quick-avatar__photo";
      img.src = item.avatar;
      img.alt = "";
      ring.appendChild(img);

      var name = document.createElement("span");
      name.className = "quick-avatar__name";
      name.textContent = item.name;

      button.appendChild(ring);
      button.appendChild(name);
      row.appendChild(button);
    });
  }

  function renderDebug(host, sorted) {
    if (!host) {
      return;
    }
    host.replaceChildren();

    var title = document.createElement("h2");
    title.className = "debug-panel__title";
    title.textContent = "快捷头像调试";

    var rule = document.createElement("p");
    rule.className = "debug-panel__rule";
    rule.textContent = "未读的排在前面。都未读或都已读时，最新一条消息排在前面。列表里咨询助理置顶，不参与时间排序。";

    var order = document.createElement("p");
    order.className = "debug-panel__order";
    order.textContent = "当前顺序：" + sorted.map(function (item) {
      return item.name;
    }).join(" → ");

    var presets = document.createElement("div");
    presets.className = "debug-presets";
    [
      ["示例", "example"],
      ["全部未读", "all-unread"],
      ["全部已读", "all-read"],
      ["仅林晓未读", "only-linxiao"],
    ].forEach(function (preset) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = preset[0];
      button.addEventListener("click", function () {
        applyPreset(preset[1]);
      });
      presets.appendChild(button);
    });

    host.appendChild(title);
    host.appendChild(rule);
    host.appendChild(order);
    host.appendChild(presets);

    items.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "debug-card";

      var name = document.createElement("div");
      name.className = "debug-card__name";
      name.textContent = item.name;

      var unreadRow = document.createElement("label");
      unreadRow.className = "debug-card__row";
      var unreadText = document.createElement("span");
      unreadText.textContent = "未读消息";
      var unreadInput = document.createElement("input");
      unreadInput.type = "checkbox";
      unreadInput.checked = item.unread;
      unreadInput.addEventListener("change", function () {
        item.unread = unreadInput.checked;
        render();
      });
      unreadRow.appendChild(unreadText);
      unreadRow.appendChild(unreadInput);

      var timeRow = document.createElement("label");
      timeRow.className = "debug-card__row";
      var timeText = document.createElement("span");
      timeText.textContent = "最新消息";
      var timeInput = document.createElement("input");
      timeInput.type = "datetime-local";
      timeInput.value = toLocalInput(item.lastMessageAt);
      timeInput.addEventListener("change", function () {
        if (!timeInput.value) {
          return;
        }
        item.lastMessageAt = new Date(timeInput.value).toISOString();
        render();
      });
      timeRow.appendChild(timeText);
      timeRow.appendChild(timeInput);

      card.appendChild(name);
      card.appendChild(unreadRow);
      card.appendChild(timeRow);
      host.appendChild(card);
    });
  }

  function render() {
    renderRow(sortQuickAvatars(items));
    syncPinnedConversations();
    if (window.JDDebug) {
      JDDebug.refresh();
    }
  }

  function applyPreset(name) {
    items = EXAMPLE.map(copyItem);
    if (name === "all-unread") {
      items.forEach(function (item) {
        item.unread = true;
      });
    } else if (name === "all-read") {
      items.forEach(function (item) {
        item.unread = false;
      });
    } else if (name === "only-linxiao") {
      items.forEach(function (item) {
        item.unread = item.id === "linxiao";
      });
    }
    render();
  }

  var JIANXIAODAN_AVATARS = [
    { id: "glasses", name: "眼镜猫", src: "assets/avatar-jianxiaodan-glasses.png" },
    { id: "beret", name: "贝雷帽", src: "assets/avatar-jianxiaodan-beret.png" },
    { id: "glasses-lilac", name: "眼镜猫·紫", src: "assets/avatar-jianxiaodan-glasses-lilac.png" },
    { id: "beret-pink", name: "贝雷帽·粉", src: "assets/avatar-jianxiaodan-beret-pink.png" },
  ];

  function jianxiaodanItem() {
    return items.filter(function (item) {
      return item.id === "jianxiaodan";
    })[0];
  }

  function applyJianxiaodanAvatar(src) {
    var item = jianxiaodanItem();
    if (item) {
      item.avatar = src;
    }
    document.querySelectorAll("[data-jianxiaodan-avatar]").forEach(function (img) {
      img.src = src;
    });
    render();
  }

  function renderAvatarDebug(host) {
    var current = jianxiaodanItem();
    host.replaceChildren();

    var title = document.createElement("h2");
    title.className = "debug-panel__title";
    title.textContent = "简小单头像";

    var rule = document.createElement("p");
    rule.className = "debug-panel__rule";
    rule.textContent = "切换后，顶部快捷头像、列表和会话里的简小单一起换。";

    var row = document.createElement("div");
    row.className = "debug-avatars";
    JIANXIAODAN_AVATARS.forEach(function (option) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "debug-avatar";
      if (current && current.avatar === option.src) {
        button.classList.add("debug-avatar--selected");
      }
      var img = document.createElement("img");
      img.src = option.src;
      img.alt = "";
      var name = document.createElement("span");
      name.textContent = option.name;
      button.appendChild(img);
      button.appendChild(name);
      button.addEventListener("click", function () {
        applyJianxiaodanAvatar(option.src);
      });
      row.appendChild(button);
    });

    host.appendChild(title);
    host.appendChild(rule);
    host.appendChild(row);
  }

  window.JDQuickAvatars = {
    sort: sortQuickAvatars,
    replace: function (next) {
      items = next.map(copyItem);
      render();
    },
    getItems: function () {
      return items.map(copyItem);
    },
  };

  JDDebug.register({
    id: "quick-avatars",
    render: function (host) {
      renderDebug(host, sortQuickAvatars(items));
    },
  });

  JDDebug.register({
    id: "jianxiaodan-avatar",
    render: function (host) {
      renderAvatarDebug(host);
    },
  });

  render();
})();
