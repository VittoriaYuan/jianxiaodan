/*
  Boss 后台示意。列表和新增弹窗都在 index.html，这里只做显隐。
*/

(function () {
  var mask = document.querySelector(".boss-mask:not([data-account-mask])");
  var dialog = document.querySelector(".boss-mask:not([data-account-mask]) .boss-dialog");
  var title = document.getElementById("boss-dialog-title");
  var okButton = document.querySelector("[data-boss-ok]");
  var publishButton = document.querySelector("[data-boss-publish]");
  var closeButton = dialog.querySelector(".boss-dialog__close");
  var scheduleField = document.querySelector("[data-boss-schedule]");
  var audienceField = document.querySelector("[data-boss-audience]");
  var excelBox = document.querySelector("[data-boss-excel]");
  var excelFile = document.querySelector("[data-boss-excel-file]");
  var excelName = document.querySelector("[data-boss-excel-name]");
  var content = document.querySelector("[data-boss-content]");
  var count = document.querySelector("[data-boss-count]");
  var kind = document.querySelector("[data-boss-kind]");
  var fields = document.querySelectorAll("[data-boss-field]");
  var contentReq = document.querySelector("[data-boss-content-req]");
  var photoReq = document.querySelector("[data-boss-photo-req]");
  var extras = document.querySelectorAll("[data-boss-extra]");
  var add = document.querySelector("[data-boss-add]");
  var boss = document.querySelector(".boss");
  var accountMask = document.querySelector("[data-account-mask]");
  var accountName = document.querySelector("[data-account-name]");
  var accountPreview = document.querySelector("[data-account-avatar-preview]");
  var accountFile = document.querySelector("[data-account-avatar-file]");
  var currentRow = null;
  var accountRow = null;
  var pendingAvatar = "";

  if (!mask || !boss || !add || !accountMask) {
    return;
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent("jd-action", { detail: { name: name, detail: detail } }));
  }

  var kindFields = {
    text: ["content"],
    photo: ["content", "photo"],
    video: ["content", "video"],
    consult: ["content", "consult"],
    course: ["content", "course"],
    activity: ["content", "link", "photo"],
    qa: ["content", "link", "photo"],
    article: ["article-id", "article-title", "article-desc", "article-cover"],
  };

  var contentRequired = {
    text: true,
    photo: true,
    video: true,
    consult: false,
    course: false,
    activity: true,
    qa: true,
  };

  function syncKind() {
    var value = kind.value;
    var shown = kindFields[value] || [];
    fields.forEach(function (node) {
      node.hidden = shown.indexOf(node.getAttribute("data-boss-field")) === -1;
    });
    contentReq.hidden = !contentRequired[value];
    photoReq.hidden = value !== "photo" && value !== "qa" && value !== "activity";
  }

  function syncCount() {
    var text = content.value.slice(0, 200);
    if (text !== content.value) {
      content.value = text;
    }
    count.textContent = text.length + "/200";
  }

  function setLocked(locked) {
    dialog.querySelectorAll("textarea, input").forEach(function (node) {
      node.readOnly = locked;
    });
    dialog.querySelectorAll("select, .boss-upload, input[type=radio], [data-boss-excel-pick]").forEach(function (node) {
      node.disabled = locked;
    });
  }

  function syncAudience() {
    var partial = dialog.querySelector('input[name="boss-audience"][value="partial"]').checked;
    excelBox.hidden = !partial;
  }

  function resetAudience() {
    dialog.querySelector('input[name="boss-audience"][value="all"]').checked = true;
    excelFile.value = "";
    excelName.textContent = "支持 .xlsx / .xls";
    syncAudience();
  }

  function markPublished(row) {
    if (!row) {
      return;
    }
    row.setAttribute("data-published", "true");
    var status = row.querySelector("[data-boss-status]");
    if (status) {
      status.textContent = "已发布";
    }
    row.querySelectorAll('[data-boss-op="edit"], [data-boss-op="publish"]').forEach(function (button) {
      button.remove();
    });
  }

  function openDialog(mode) {
    title.textContent = mode === "edit" ? "编辑消息" : mode === "view" ? "查看消息" : "新增消息";
    dialog.setAttribute("data-mode", mode);
    var drafting = mode !== "view";
    publishButton.hidden = !drafting;
    closeButton.hidden = drafting;
    scheduleField.hidden = !drafting;
    audienceField.hidden = !drafting;
    resetAudience();
    okButton.hidden = !drafting;
    okButton.textContent = "保存";
    okButton.className = "boss-btn boss-btn--ghost";
    setLocked(mode === "view");
    mask.hidden = false;
    syncKind();
  }

  function closeDialog() {
    mask.hidden = true;
  }

  function closeAccountDialog() {
    accountMask.hidden = true;
    accountFile.value = "";
  }

  function openAccountDialog(row) {
    accountRow = row;
    pendingAvatar = row.getAttribute("data-avatar") || "";
    accountName.value = row.getAttribute("data-nickname") || "";
    accountPreview.src = pendingAvatar;
    accountPreview.alt = accountName.value;
    closeDialog();
    accountMask.hidden = false;
  }

  function resetForm() {
    content.value = "";
    extras.forEach(function (input) {
      input.value = "";
    });
    kind.value = "photo";
    resetAudience();
    syncCount();
    syncKind();
  }

  add.addEventListener("click", function () {
    currentRow = null;
    resetForm();
    openDialog("add");
    emit("boss-add-message", {});
  });

  audienceField.addEventListener("change", function (event) {
    if (event.target.name === "boss-audience") {
      syncAudience();
    }
  });

  document.querySelector("[data-boss-excel-pick]").addEventListener("click", function () {
    excelFile.click();
  });

  excelFile.addEventListener("change", function () {
    var file = excelFile.files && excelFile.files[0];
    excelName.textContent = file ? file.name : "支持 .xlsx / .xls";
  });

  content.addEventListener("input", syncCount);
  kind.addEventListener("change", function () {
    syncKind();
    emit("boss-message-kind", { id: kind.value });
  });

  mask.addEventListener("click", function (event) {
    if (event.target === mask || event.target.closest("[data-boss-close]")) {
      closeDialog();
      return;
    }
    if (event.target.closest("[data-boss-publish]")) {
      emit("boss-publish", { id: currentRow ? currentRow.getAttribute("data-id") : "" });
      markPublished(currentRow);
      closeDialog();
      return;
    }
    if (event.target.closest("[data-boss-ok]")) {
      emit("boss-save-message", { id: kind.value });
      closeDialog();
    }
  });

  function showBossPage(page) {
    document.querySelectorAll("[data-boss-page]").forEach(function (tab) {
      tab.setAttribute("aria-selected", tab.getAttribute("data-boss-page") === page ? "true" : "false");
    });
    boss.querySelectorAll("[data-boss-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-boss-panel") !== page;
    });
    closeDialog();
    closeAccountDialog();
  }

  boss.addEventListener("click", function (event) {
    var accountOp = event.target.closest("[data-account-op]");
    if (accountOp) {
      var row = accountOp.closest("tr");
      emit("boss-account-edit", { id: row ? row.getAttribute("data-id") : "" });
      if (row) {
        openAccountDialog(row);
      }
      return;
    }
    var op = event.target.closest("[data-boss-op]");
    if (!op) {
      return;
    }
    var row = op.closest("tr");
    var name = op.getAttribute("data-boss-op");
    emit("boss-" + name, { id: row ? row.getAttribute("data-id") : "" });
    if (name === "publish") {
      markPublished(row);
      return;
    }
    if (name === "edit" && row && row.getAttribute("data-published") === "true") {
      name = "view";
    }
    if (name !== "view" && name !== "edit") {
      return;
    }
    currentRow = row;
    content.value = row.getAttribute("data-text") || "";
    kind.value = row.getAttribute("data-kind") || "text";
    syncCount();
    openDialog(name);
  });

  document.querySelector(".stage").addEventListener("click", function (event) {
    var pageTab = event.target.closest("[data-boss-page]");
    if (pageTab) {
      showBossPage(pageTab.getAttribute("data-boss-page"));
      return;
    }
    if (event.target.closest('[data-proto-tab="back"]')) {
      showBossPage("messages");
      return;
    }
    if (event.target.closest('[data-proto-tab="front"]')) {
      closeDialog();
      closeAccountDialog();
    }
  });

  document.querySelector("[data-account-avatar-pick]").addEventListener("click", function () {
    accountFile.click();
  });

  accountFile.addEventListener("change", function () {
    var file = accountFile.files && accountFile.files[0];
    if (!file) {
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      pendingAvatar = String(reader.result || "");
      accountPreview.src = pendingAvatar;
    };
    reader.readAsDataURL(file);
  });

  accountMask.addEventListener("click", function (event) {
    if (event.target === accountMask || event.target.closest("[data-account-close]")) {
      closeAccountDialog();
      return;
    }
    if (!event.target.closest("[data-account-save]") || !accountRow) {
      return;
    }
    var nickname = accountName.value.trim();
    if (!nickname) {
      return;
    }
    accountRow.setAttribute("data-nickname", nickname);
    accountRow.setAttribute("data-avatar", pendingAvatar);
    accountRow.querySelector("[data-account-nickname]").textContent = nickname;
    var thumb = accountRow.querySelector(".boss-account-avatar");
    thumb.src = pendingAvatar;
    thumb.alt = nickname;
    emit("boss-account-save", { id: accountRow.getAttribute("data-id") });
    closeAccountDialog();
  });
})();
