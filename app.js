/* Поведение страницы: показывает меню из menu.js и хранит корзину в localStorage. */
(function () {
  "use strict";

  var STORAGE_KEY = "shaurma-cart-v1";
  var TELEGRAM_USERNAME = "Nurlan"; // ник в Telegram без @
  var MAX_QTY = 99;
  var menuData = Array.isArray(window.MENU) ? window.MENU : [];
  var cart = {}; // ключ строки -> { itemId, addonIds, qty }

  var sectionsEl = document.getElementById("menu-sections");
  var barEl = document.getElementById("order-bar");
  var countEl = document.getElementById("order-count");
  var sumEl = document.getElementById("order-sum");
  var cartOpenBtn = document.getElementById("cart-open");
  var cartOverlay = document.getElementById("cart-overlay");
  var cartCloseBtn = document.getElementById("cart-close");
  var cartLinesEl = document.getElementById("cart-lines");
  var cartTotalEl = document.getElementById("cart-total");
  var cartClearBtn = document.getElementById("cart-clear");
  var orderForm = document.getElementById("order-form");
  var nameEl = document.getElementById("order-name");
  var addressField = document.getElementById("address-field");
  var addressEl = document.getElementById("order-address");
  var commentEl = document.getElementById("order-comment");
  var orderError = document.getElementById("order-error");
  var orderNote = document.getElementById("order-note");
  var orderHint = document.getElementById("order-hint");
  var copyManual = document.getElementById("copy-manual");
  var copyManualText = document.getElementById("copy-manual-text");
  var copyBtn = document.getElementById("copy-order");
  var placeOrderBtn = document.getElementById("place-order");
  var telegramLink = document.getElementById("telegram-link");

  var itemMap = {};
  var sectionByItem = {};

  menuData.forEach(function (section) {
    (section.items || []).forEach(function (item) {
      itemMap[item.id] = item;
      sectionByItem[item.id] = section;
    });
  });

  function formatPrice(value) {
    return new Intl.NumberFormat("ru-RU").format(value) + " ₸";
  }

  function plural(n, one, few, many) {
    var m10 = n % 10;
    var m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function sortedCopy(list) {
    return list.slice().sort();
  }

  function makeKey(itemId, addonIds) {
    return itemId + "|" + sortedCopy(addonIds).join(",");
  }

  function getAddon(itemId, addonId) {
    var section = sectionByItem[itemId];
    if (!section || !Array.isArray(section.addons)) return null;
    for (var i = 0; i < section.addons.length; i++) {
      if (section.addons[i].id === addonId) return section.addons[i];
    }
    return null;
  }

  function unitPrice(itemId, addonIds) {
    var item = itemMap[itemId];
    if (!item) return 0;
    var total = Number(item.price) || 0;
    addonIds.forEach(function (id) {
      var addon = getAddon(itemId, id);
      if (addon) total += Number(addon.price) || 0;
    });
    return total;
  }

  /* --- Сохранение и загрузка корзины --- */

  function saveCart() {
    try {
      var lines = Object.keys(cart).map(function (key) {
        return {
          itemId: cart[key].itemId,
          addons: cart[key].addonIds,
          qty: cart[key].qty
        };
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch (err) {
      // Если хранилище недоступно, корзина всё равно работает в памяти страницы.
    }
  }

  function loadCart() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return {};
    }
    if (!raw) return {};

    try {
      var saved = JSON.parse(raw);
      if (!Array.isArray(saved)) throw new Error("not an array");

      var result = {};
      saved.forEach(function (entry) {
        if (!entry || typeof entry !== "object") throw new Error("bad entry");
        if (typeof entry.itemId !== "string" || !itemMap[entry.itemId]) throw new Error("unknown item");
        if (!Array.isArray(entry.addons)) throw new Error("bad addons");
        if (typeof entry.qty !== "number" || !isFinite(entry.qty) ||
            entry.qty < 1 || entry.qty > MAX_QTY || Math.floor(entry.qty) !== entry.qty) {
          throw new Error("bad qty");
        }

        var addonIds = [];
        entry.addons.forEach(function (id) {
          if (typeof id !== "string" || !getAddon(entry.itemId, id)) throw new Error("unknown addon");
          if (addonIds.indexOf(id) === -1) addonIds.push(id);
        });

        addonIds = sortedCopy(addonIds);
        var key = makeKey(entry.itemId, addonIds);
        if (!result[key]) {
          result[key] = { itemId: entry.itemId, addonIds: addonIds, qty: entry.qty };
        }
      });
      return result;
    } catch (err) {
      // Данные испорчены — начинаем с пустой корзины.
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      return {};
    }
  }

  function setQty(itemId, addonIds, qty) {
    var key = makeKey(itemId, sortedCopy(addonIds));
    if (qty < 1) {
      delete cart[key];
    } else {
      if (qty > MAX_QTY) qty = MAX_QTY;
      cart[key] = { itemId: itemId, addonIds: sortedCopy(addonIds), qty: qty };
    }
    saveCart();
    renderCart();
  }

  /* --- Меню --- */

  function renderMenu() {
    menuData.forEach(function (section) {
      var block = el("section", "menu-section");
      block.id = "section-" + section.id;

      var head = el("div", "menu-section__head");
      head.appendChild(el("span", "menu-section__emoji", section.emoji || "✦"));
      head.appendChild(el("h3", "", section.title));
      block.appendChild(head);

      var list = el("div", "menu-items");
      (section.items || []).forEach(function (item) {
        var card = el("article", "item-card");
        card.dataset.itemId = item.id;

        var top = el("div", "item-card__top");
        top.appendChild(el("h4", "item-card__name", item.name));
        top.appendChild(el("span", "item-card__price", formatPrice(item.price)));
        card.appendChild(top);

        if (item.description) {
          card.appendChild(el("p", "item-card__desc", item.description));
        }

        if (Array.isArray(section.addons) && section.addons.length > 0) {
          var addons = el("div", "addons");
          addons.appendChild(el("p", "addons__title", "Добавки к шаурме"));
          section.addons.forEach(function (addon, index) {
            var label = el("label", "addon");
            var input = document.createElement("input");
            input.type = "checkbox";
            input.value = addon.id;
            input.id = "addon-" + item.id + "-" + index;
            label.appendChild(input);
            label.appendChild(el("span", "addon__name", addon.name));
            label.appendChild(el("span", "addon__price", "+" + formatPrice(addon.price)));
            addons.appendChild(label);
          });
          card.appendChild(addons);
        }

        var controls = el("div", "item-card__controls");
        var add = el("button", "item-card__add", "Добавить");
        add.type = "button";
        add.dataset.action = "add";
        controls.appendChild(add);
        card.appendChild(controls);
        list.appendChild(card);
      });

      block.appendChild(list);
      sectionsEl.appendChild(block);
    });
  }

  sectionsEl.addEventListener("click", function (event) {
    var btn = event.target.closest('button[data-action="add"]');
    if (!btn) return;
    var card = btn.closest(".item-card");
    if (!card) return;

    var addonIds = [];
    card.querySelectorAll('.addons input[type="checkbox"]:checked').forEach(function (input) {
      addonIds.push(input.value);
    });

    var key = makeKey(card.dataset.itemId, addonIds);
    var current = cart[key] ? cart[key].qty : 0;
    setQty(card.dataset.itemId, addonIds, current + 1);

    // Снимаем выбор добавок, чтобы следующий заказ начинался чисто.
    card.querySelectorAll('.addons input[type="checkbox"]').forEach(function (input) {
      input.checked = false;
    });
  });

  /* --- Корзина --- */

  function renderCart() {
    var keys = Object.keys(cart);
    var count = 0;
    var total = 0;

    cartLinesEl.textContent = "";

    keys.forEach(function (key) {
      var line = cart[key];
      var item = itemMap[line.itemId];
      if (!item) return;

      count += line.qty;
      var price = unitPrice(line.itemId, line.addonIds);
      var lineSum = price * line.qty;
      total += lineSum;

      var card = el("div", "cart-line");
      card.dataset.key = key;

      var head = el("div", "cart-line__head");
      if (item.photo) {
        var photo = document.createElement("img");
        photo.className = "cart-line__photo";
        photo.src = item.photo;
        photo.alt = item.name;
        photo.loading = "lazy";
        photo.addEventListener("error", function () {
          photo.hidden = true;
        });
        head.appendChild(photo);
      }

      var info = el("div", "cart-line__info");
      info.appendChild(el("p", "cart-line__name", item.name));

      if (line.addonIds.length > 0) {
        var names = line.addonIds.map(function (id) {
          var addon = getAddon(line.itemId, id);
          return addon ? addon.name : "";
        }).filter(Boolean);
        info.appendChild(el("p", "cart-line__addons", names.join(", ")));
      }

      head.appendChild(info);
      card.appendChild(head);

      var bottom = el("div", "cart-line__bottom");
      var actions = el("div", "cart-line__actions");

      var minus = el("button", "qty__btn", "−");
      minus.type = "button";
      minus.dataset.action = "minus";
      minus.setAttribute("aria-label", "Уменьшить: " + item.name);

      var value = el("span", "qty__value", String(line.qty));

      var plus = el("button", "qty__btn", "+");
      plus.type = "button";
      plus.dataset.action = "plus";
      plus.setAttribute("aria-label", "Увеличить: " + item.name);

      var remove = el("button", "cart-line__remove", "Удалить");
      remove.type = "button";
      remove.dataset.action = "remove";

      actions.appendChild(minus);
      actions.appendChild(value);
      actions.appendChild(plus);
      actions.appendChild(remove);

      bottom.appendChild(actions);
      bottom.appendChild(el("span", "cart-line__sum", formatPrice(lineSum)));
      card.appendChild(bottom);
      cartLinesEl.appendChild(card);
    });

    if (keys.length === 0) {
      cartLinesEl.appendChild(el("p", "cart-empty", "Корзина пуста. Выберите что-нибудь из меню."));
    }

    barEl.hidden = count === 0;
    countEl.textContent = count + " " + plural(count, "позиция", "позиции", "позиций");
    sumEl.textContent = formatPrice(total);
    cartTotalEl.textContent = formatPrice(total);
    hideOrderMessages();
  }

  cartLinesEl.addEventListener("click", function (event) {
    var btn = event.target.closest("button[data-action]");
    if (!btn) return;
    var card = btn.closest(".cart-line");
    if (!card) return;

    var line = cart[card.dataset.key];
    if (!line) return;

    var action = btn.dataset.action;
    if (action === "plus") setQty(line.itemId, line.addonIds, line.qty + 1);
    else if (action === "minus") setQty(line.itemId, line.addonIds, line.qty - 1);
    else if (action === "remove") setQty(line.itemId, line.addonIds, 0);
  });

  function safeFocus(node) {
    // Во встроенных окнах браузер запрещает фокус без действия пользователя.
    try {
      if (!navigator.userActivation || navigator.userActivation.isActive) node.focus();
    } catch (err) {}
  }

  function openCart() {
    if (Object.keys(cart).length === 0) return;
    cartOverlay.hidden = false;
    safeFocus(cartCloseBtn);
  }

  function closeCart() {
    cartOverlay.hidden = true;
    safeFocus(cartOpenBtn);
  }

  cartOpenBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) closeCart();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !cartOverlay.hidden) closeCart();
  });

  cartClearBtn.addEventListener("click", function () {
    cart = {};
    saveCart();
    renderCart();
    closeCart();
  });

  /* --- Оформление заказа --- */

  function hideOrderMessages() {
    orderError.hidden = true;
    orderError.textContent = "";
    orderNote.hidden = true;
    orderNote.textContent = "";
    orderHint.hidden = true;
    orderHint.textContent = "";
    telegramLink.hidden = true;
    copyManual.hidden = true;
    copyManualText.value = "";
  }

  function revealFeedback(node) {
    node.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function showOrderError(message, manualText) {
    orderNote.hidden = true;
    orderNote.textContent = "";
    orderHint.hidden = true;
    orderHint.textContent = "";
    if (manualText) {
      copyManualText.value = manualText;
      copyManual.hidden = false;
    } else {
      copyManual.hidden = true;
    }
    orderError.textContent = message;
    orderError.hidden = false;
    revealFeedback(orderError);
  }

  function showOrderNote(message) {
    orderError.hidden = true;
    orderError.textContent = "";
    copyManual.hidden = true;
    orderNote.textContent = message;
    orderNote.hidden = false;
    revealFeedback(orderNote);
  }

  function getMethod() {
    var checked = orderForm.querySelector('input[name="method"]:checked');
    return checked ? checked.value : "pickup";
  }

  function updateAddressField() {
    addressField.hidden = getMethod() !== "delivery";
    hideOrderMessages();
  }

  function validateOrder() {
    if (Object.keys(cart).length === 0) {
      showOrderError("Корзина пуста. Добавьте позиции из меню.");
      return false;
    }
    if (!nameEl.value.trim()) {
      showOrderError("Укажите имя — это обязательное поле.");
      safeFocus(nameEl);
      return false;
    }
    if (getMethod() === "delivery" && !addressEl.value.trim()) {
      showOrderError("Для доставки укажите адрес.");
      safeFocus(addressEl);
      return false;
    }
    hideOrderMessages();
    return true;
  }

  function buildOrderText() {
    var lines = ["Заказ из «Шаурма», Кокшетау", ""];
    var total = 0;
    var number = 1;

    Object.keys(cart).forEach(function (key) {
      var line = cart[key];
      var item = itemMap[line.itemId];
      if (!item) return;

      var lineSum = unitPrice(line.itemId, line.addonIds) * line.qty;
      total += lineSum;

      var addonsText = "";
      if (line.addonIds.length > 0) {
        var names = line.addonIds.map(function (id) {
          var addon = getAddon(line.itemId, id);
          return addon ? addon.name : "";
        }).filter(Boolean);
        if (names.length > 0) addonsText = " (" + names.join(", ") + ")";
      }

      lines.push(number + ". " + item.name + addonsText + " × " + line.qty + " — " + formatPrice(lineSum));
      number++;
    });

    var delivery = getMethod() === "delivery";
    lines.push("");
    lines.push("Общая сумма: " + formatPrice(total));
    lines.push("Имя: " + nameEl.value.trim());
    lines.push("Способ получения: " + (delivery ? "Доставка" : "Самовывоз"));
    lines.push("Адрес: " + (delivery ? addressEl.value.trim() : "—"));
    lines.push("Комментарий: " + (commentEl.value.trim() || "—"));
    return lines.join("\n");
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(area);
    return ok;
  }

  function copyOrderText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  orderForm.querySelectorAll('input[name="method"]').forEach(function (radio) {
    radio.addEventListener("change", updateAddressField);
  });
  orderForm.addEventListener("input", hideOrderMessages);

  function handleOrder() {
    if (!validateOrder()) return;
    var text = buildOrderText();
    var url = "https://t.me/" + TELEGRAM_USERNAME + "?text=" + encodeURIComponent(text);
    telegramLink.href = url;
    telegramLink.hidden = true;

    var opened = null;
    try {
      opened = window.open(url, "_blank");
    } catch (err) {
      opened = null;
    }

    showOrderNote('Нажмите "Отправить" в Telegram');
    if (!opened) {
      // Если блокировщик окон или песочница не дали открыть вкладку,
      // показываем обычную ссылку — клик по ней открывает вкладку всегда.
      telegramLink.hidden = false;
      orderHint.textContent = "Вкладка не открылась автоматически. Нажмите «Открыть Telegram» или «Скопировать заказ».";
      orderHint.hidden = false;
    }
  }

  placeOrderBtn.addEventListener("click", handleOrder);
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();
    handleOrder();
  });

  copyBtn.addEventListener("click", function () {
    if (!validateOrder()) return;
    var text = buildOrderText();
    copyOrderText(text).then(function (ok) {
      if (ok === false) showOrderError("Не удалось скопировать автоматически. Скопируйте текст ниже вручную.", text);
      else showOrderNote("Текст заказа скопирован. Вставьте его в Telegram.");
    });
  });

  cart = loadCart();
  renderMenu();
  renderCart();
})();
