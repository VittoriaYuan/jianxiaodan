/*
  Boss 后台示意。列表和新增弹窗都在 index.html，这里只做显隐。
*/

(function () {
  var mask = document.querySelector(".boss-mask");
  var dialog = document.querySelector(".boss-dialog");
  var title = document.getElementById("boss-dialog-title");
  var okButton = document.querySelector("[data-boss-ok]");
  var publishButton = document.querySelector("[data-boss-publish]");
  var closeButton = dialog.querySelector(".boss-dialog__close");
  var scheduleField = document.querySelector("[data-boss-schedule]");
  var content = document.querySelector("[data-boss-content]");
  var count = document.querySelector("[data-boss-count]");
  var kind = document.querySelector("[data-boss-kind]");
  var fields = document.querySelectorAll("[data-boss-field]");
  var contentReq = document.querySelector("[data-boss-content-req]");
  var photoReq = document.querySelector("[data-boss-photo-req]");
  var extras = document.querySelectorAll("[data-boss-extra]");
  var add = document.querySelector("[data-boss-add]");
  var boss = document.querySelector(".boss");
  var currentRow = null;

  if (!mask || !boss || !add) {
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
    article: ["link", "article-title", "article-desc", "article-cover"],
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
    photoReq.hidden = value !== "photo";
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
    dialog.querySelectorAll("select, .boss-upload").forEach(function (node) {
      node.disabled = locked;
    });
  }

  function markPublished(row) {
    if (!row) {
      return;
    }
    row.setAttribute("data-published", "true");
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

  function resetForm() {
    content.value = "";
    extras.forEach(function (input) {
      input.value = "";
    });
    kind.value = "photo";
    syncCount();
    syncKind();
  }

  add.addEventListener("click", function () {
    currentRow = null;
    resetForm();
    openDialog("add");
    emit("boss-add-message", {});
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

  boss.addEventListener("click", function (event) {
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
    if (event.target.closest('[data-proto-tab="front"]')) {
      closeDialog();
    }
  });
})();
