/* Поведение страницы: меню из menu.js, корзина в localStorage, два языка (RU/KZ). */
(function () {
  "use strict";

  var STORAGE_KEY = "shaurma-cart-v1";
  var LANG_KEY = "shaurma-lang-v1";
  var TELEGRAM_USERNAME = "Nurlan"; // ник в Telegram без @
  var MAX_QTY = 99;
  var menuData = Array.isArray(window.MENU) ? window.MENU : [];
  var cart = {}; // ключ строки -> { itemId, addonIds, qty }

  var I18N = {
    ru: {
      pageTitle: "Шаурма — Кокшетау",
      brandName: "Шаурма",
      brandCity: "Кокшетау",
      navContacts: "Контакты",
      heroEyebrow: "Вкусно и по-домашнему",
      heroTitle: "Шаурма",
      heroCity: "в Кокшетау",
      heroLead: "Горячая, сочная и всегда свежая. Собрали меню — выбирайте то, что настроение просит.",
      heroCta: "Собрать заказ",
      heroHours: "🕘 Ежедневно 9:00–23:00",
      heroAddress: "📍 ул. Абая, 23",
      heroTag: "Сделано с душой",
      menuEyebrow: "Выбирайте",
      menuTitle: "Наше меню",
      menuText: "Все цены в тенге. Добавляйте позиции — внизу посчитаем сумму заказа.",
      contactsEyebrow: "Заходите",
      contactsTitle: "Контакты",
      addressTitle: "Адрес",
      addressText: "Город Кокшетау<br>улица Абая, дом 23",
      hoursTitle: "Часы работы",
      hoursText: "Ежедневно<br>с 9:00 до 23:00",
      footerBrand: "Шаурма · Кокшетау",
      footerNote: "Учебный проект",
      cartButton: "Корзина",
      cartTitle: "Корзина",
      closeCart: "Закрыть корзину",
      checkoutTitle: "Оформление заказа",
      nameLabel: "Имя *",
      namePlaceholder: "Как к вам обращаться",
      methodLabel: "Способ получения",
      pickup: "Самовывоз",
      delivery: "Доставка",
      addressLabel: "Адрес доставки *",
      addressPlaceholder: "Улица, дом",
      commentLabel: "Комментарий",
      commentPlaceholder: "Пожелания к заказу",
      orderButton: "Заказать",
      copyButton: "Скопировать заказ",
      openTelegram: "Открыть Telegram",
      manualCopyAria: "Текст заказа для ручного копирования",
      manualCopyHint: "Выделите текст и скопируйте вручную.",
      totalLabel: "Общая сумма",
      clearCart: "Очистить корзину",
      add: "Добавить",
      addonsFallback: "Добавки",
      cartEmpty: "Корзина пуста. Выберите что-нибудь из меню.",
      remove: "Удалить",
      decrease: "Уменьшить: ",
      increase: "Увеличить: ",
      posOne: "позиция",
      posFew: "позиции",
      posMany: "позиций",
      nameError: "Укажите имя — это обязательное поле.",
      addressError: "Для доставки укажите адрес.",
      emptyOrderError: "Корзина пуста. Добавьте позиции из меню.",
      copySuccess: "Текст заказа скопирован. Вставьте его в Telegram.",
      copyFail: "Не удалось скопировать автоматически. Скопируйте текст ниже вручную.",
      orderNote: "Нажмите \"Отправить\" в Telegram",
      orderHintBlocked: "Вкладка не открылась автоматически. Нажмите «Открыть Telegram» или «Скопировать заказ».",
      msgTitle: "Заказ из «Шаурма», Кокшетау",
      msgTotal: "Общая сумма",
      msgName: "Имя",
      msgMethod: "Способ получения",
      msgAddress: "Адрес",
      msgComment: "Комментарий",
      msgPickup: "Самовывоз",
      msgDelivery: "Доставка",
      msgNoAddress: "—",
      msgNoComment: "—"
    },
    kk: {
      pageTitle: "Шаурма — Көкшетау",
      brandName: "Шаурма",
      brandCity: "Көкшетау",
      navContacts: "Байланыс",
      heroEyebrow: "Дәмді әрі үйдегідей",
      heroTitle: "Шаурма",
      heroCity: "Көкшетауда",
      heroLead: "Ыстық, шырынды әрі әрқашан жаңа. Мәзір дайын — көңіліңіз қалағанды таңдаңыз.",
      heroCta: "Тапсырыс жинау",
      heroHours: "🕘 Күн сайын 9:00–23:00",
      heroAddress: "📍 Абай к-сі, 23",
      heroTag: "Жанашырлықпен дайындалған",
      menuEyebrow: "Таңдаңыз",
      menuTitle: "Біздің мәзір",
      menuText: "Барлық баға теңгемен. Позицияларды қосыңыз — сомасын төменде есептейміз.",
      contactsEyebrow: "Келіңіз",
      contactsTitle: "Байланыс",
      addressTitle: "Мекенжай",
      addressText: "Көкшетау қаласы<br>Абай көшесі, 23-үй",
      hoursTitle: "Жұмыс уақыты",
      hoursText: "Күн сайын<br>9:00–23:00",
      footerBrand: "Шаурма · Көкшетау",
      footerNote: "Оқу жобасы",
      cartButton: "Себет",
      cartTitle: "Себет",
      closeCart: "Себетті жабу",
      checkoutTitle: "Тапсырысты рәсімдеу",
      nameLabel: "Аты *",
      namePlaceholder: "Сізге қалай хабарласамыз",
      methodLabel: "Алу тәсілі",
      pickup: "Өзі алып кету",
      delivery: "Жеткізу",
      addressLabel: "Жеткізу мекенжайы *",
      addressPlaceholder: "Көше, үй",
      commentLabel: "Түсініктеме",
      commentPlaceholder: "Тапсырысқа тілегіңіз",
      orderButton: "Тапсырыс беру",
      copyButton: "Тапсырысты көшіру",
      openTelegram: "Telegram ашу",
      manualCopyAria: "Қолмен көшіру үшін тапсырыс мәтіні",
      manualCopyHint: "Мәтінді белгілеп, қолмен көшіріңіз.",
      totalLabel: "Жалпы сома",
      clearCart: "Себетті тазалау",
      add: "Қосу",
      addonsFallback: "Қосымшалар",
      cartEmpty: "Себет бос. Мәзірден бірдеңе таңдаңыз.",
      remove: "Өшіру",
      decrease: "Азайту: ",
      increase: "Көбейту: ",
      posOne: "позиция",
      posFew: "позиция",
      posMany: "позиция",
      nameError: "Атыңызды жазыңыз — бұл міндетті өріс.",
      addressError: "Жеткізу үшін мекенжайды жазыңыз.",
      emptyOrderError: "Себет бос. Мәзірден позиция қосыңыз.",
      copySuccess: "Тапсырыс мәтіні көшірілді. Оны Telegram-ға қойыңыз.",
      copyFail: "Автоматты көшіру сәтсіз болды. Төмендегі мәтінді қолмен көшіріңіз.",
      orderNote: "Telegram-да \"Жіберу\" батырмасын басыңыз",
      orderHintBlocked: "Қойынды автоматты ашылмады. «Telegram ашу» немесе «Тапсырысты көшіру» батырмасын басыңыз.",
      msgTitle: "«Шаурма», Көкшетау тапсырысы",
      msgTotal: "Жалпы сома",
      msgName: "Аты",
      msgMethod: "Алу тәсілі",
      msgAddress: "Мекенжай",
      msgComment: "Түсініктеме",
      msgPickup: "Өзі алып кету",
      msgDelivery: "Жеткізу",
      msgNoAddress: "—",
      msgNoComment: "—"
    }
  };

  var currentLang = "ru";
  try {
    var savedLang = window.localStorage.getItem(LANG_KEY);
    if (savedLang === "kk" || savedLang === "ru") currentLang = savedLang;
  } catch (err) {}

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key;
  }

  function pick(obj, base) {
    if (!obj) return "";
    if (currentLang === "kk") return obj[base + "Kk"] || obj[base] || "";
    return obj[base] || "";
  }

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
    return new Intl.NumberFormat(currentLang === "kk" ? "kk-KZ" : "ru-RU").format(value) + " ₸";
  }

  function plural(n, one, few, many) {
    if (currentLang === "kk") return one;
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

      var next = {};
      saved.forEach(function (entry) {
        if (!entry || typeof entry !== "object") return;
        if (typeof entry.itemId !== "string" || !itemMap[entry.itemId]) return;

        var qty = Number(entry.qty);
        if (!Number.isFinite(qty) || qty < 1) return;
        qty = Math.min(MAX_QTY, Math.floor(qty));

        var addonIds = [];
        if (Array.isArray(entry.addons)) {
          entry.addons.forEach(function (id) {
            if (typeof id !== "string") return;
            if (getAddon(entry.itemId, id) && addonIds.indexOf(id) === -1) addonIds.push(id);
          });
        }

        next[makeKey(entry.itemId, addonIds)] = {
          itemId: entry.itemId,
          addonIds: sortedCopy(addonIds),
          qty: qty
        };
      });
      return next;
    } catch (err) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (removeErr) {}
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
    sectionsEl.textContent = "";
    menuData.forEach(function (section) {
      var block = el("section", "menu-section");
      block.id = "section-" + section.id;

      var head = el("div", "menu-section__head");
      head.appendChild(el("span", "menu-section__emoji", section.emoji || "✦"));
      head.appendChild(el("h3", "", pick(section, "title")));
      block.appendChild(head);

      var list = el("div", "menu-items");
      (section.items || []).forEach(function (item) {
        var card = el("article", "item-card");
        card.dataset.itemId = item.id;

        if (item.photo) {
          var photoWrap = el("div", "item-card__photo-wrap");
          var photo = document.createElement("img");
          photo.className = "item-card__photo";
          photo.src = item.photo;
          photo.alt = pick(item, "name");
          photo.loading = "lazy";
          photo.addEventListener("error", function () {
            photoWrap.hidden = true;
          });
          photoWrap.appendChild(photo);
          card.appendChild(photoWrap);
        }

        var top = el("div", "item-card__top");
        top.appendChild(el("h4", "item-card__name", pick(item, "name")));
        top.appendChild(el("span", "item-card__price", formatPrice(item.price)));
        card.appendChild(top);

        var desc = pick(item, "description");
        if (desc) {
          card.appendChild(el("p", "item-card__desc", desc));
        }

        if (Array.isArray(section.addons) && section.addons.length > 0) {
          var addons = el("div", "addons");
          addons.appendChild(el("p", "addons__title", pick(section, "addonsTitle") || t("addonsFallback")));
          section.addons.forEach(function (addon, index) {
            var label = el("label", "addon");
            var input = document.createElement("input");
            input.type = "checkbox";
            input.value = addon.id;
            input.id = "addon-" + item.id + "-" + index;
            label.appendChild(input);
            label.appendChild(el("span", "addon__name", pick(addon, "name")));
            label.appendChild(el("span", "addon__price", "+" + formatPrice(addon.price)));
            addons.appendChild(label);
          });
          card.appendChild(addons);
        }

        var controls = el("div", "item-card__controls");
        var add = el("button", "item-card__add", t("add"));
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
        photo.alt = pick(item, "name");
        photo.loading = "lazy";
        photo.addEventListener("error", function () {
          photo.hidden = true;
        });
        head.appendChild(photo);
      }

      var info = el("div", "cart-line__info");
      info.appendChild(el("p", "cart-line__name", pick(item, "name")));

      if (line.addonIds.length > 0) {
        var names = line.addonIds.map(function (id) {
          var addon = getAddon(line.itemId, id);
          return addon ? pick(addon, "name") : "";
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
      minus.setAttribute("aria-label", t("decrease") + pick(item, "name"));

      var value = el("span", "qty__value", String(line.qty));

      var plus = el("button", "qty__btn", "+");
      plus.type = "button";
      plus.dataset.action = "plus";
      plus.setAttribute("aria-label", t("increase") + pick(item, "name"));

      var remove = el("button", "cart-line__remove", t("remove"));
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
      cartLinesEl.appendChild(el("p", "cart-empty", t("cartEmpty")));
    }

    barEl.hidden = count === 0;
    countEl.textContent = count + " " + plural(count, t("posOne"), t("posFew"), t("posMany"));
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

  /* --- Язык --- */

  function applyStaticLang() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var value = t(key);
      if (node.getAttribute("data-i18n-html") === "1") node.innerHTML = value;
      else node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(lang) {
    currentLang = lang === "kk" ? "kk" : "ru";
    try { window.localStorage.setItem(LANG_KEY, currentLang); } catch (err) {}
    applyStaticLang();
    renderMenu();
    renderCart();
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });

  /* --- Оформление заказа --- */

  function getMethod() {
    var checked = orderForm.querySelector('input[name="method"]:checked');
    return checked ? checked.value : "pickup";
  }

  function syncMethodUI() {
    var delivery = getMethod() === "delivery";
    addressField.hidden = !delivery;
  }

  orderForm.addEventListener("change", function (event) {
    if (event.target && event.target.name === "method") syncMethodUI();
  });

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

  function collectLines() {
    var lines = [];
    var total = 0;
    Object.keys(cart).forEach(function (key) {
      var line = cart[key];
      var item = itemMap[line.itemId];
      if (!item) return;
      var addonNames = line.addonIds.map(function (id) {
        var addon = getAddon(line.itemId, id);
        return addon ? pick(addon, "name") : "";
      }).filter(Boolean);
      var price = unitPrice(line.itemId, line.addonIds);
      var lineSum = price * line.qty;
      total += lineSum;
      lines.push({ name: pick(item, "name"), addons: addonNames, qty: line.qty, lineSum: lineSum });
    });
    return { lines: lines, total: total };
  }

  function buildOrderText() {
    var data = collectLines();
    var name = nameEl.value.trim();
    var method = getMethod();
    var address = addressEl.value.trim();
    var comment = commentEl.value.trim();

    var text = t("msgTitle") + "\n\n";
    data.lines.forEach(function (line, index) {
      var label = line.name;
      if (line.addons.length > 0) label += " (" + line.addons.join(", ") + ")";
      text += (index + 1) + ". " + label + " × " + line.qty + " — " + formatPrice(line.lineSum) + "\n";
    });
    text += "\n" + t("msgTotal") + ": " + formatPrice(data.total) + "\n";
    text += t("msgName") + ": " + name + "\n";
    text += t("msgMethod") + ": " + (method === "delivery" ? t("msgDelivery") : t("msgPickup")) + "\n";
    text += t("msgAddress") + ": " + (method === "delivery" ? address : t("msgNoAddress")) + "\n";
    text += t("msgComment") + ": " + (comment || t("msgNoComment"));
    return text;
  }

  function validateOrder() {
    if (Object.keys(cart).length === 0) {
      showOrderError(t("emptyOrderError"));
      return false;
    }
    if (!nameEl.value.trim()) {
      showOrderError(t("nameError"));
      safeFocus(nameEl);
      return false;
    }
    if (getMethod() === "delivery" && !addressEl.value.trim()) {
      showOrderError(t("addressError"));
      safeFocus(addressEl);
      return false;
    }
    return true;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (err) {
        document.body.removeChild(area);
        reject(err);
      }
    });
  }

  copyBtn.addEventListener("click", function () {
    if (!validateOrder()) return;
    var text = buildOrderText();
    copyText(text).then(function () {
      showOrderNote(t("copySuccess"));
    }).catch(function () {
      showOrderError(t("copyFail"), text);
    });
  });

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

    showOrderNote(t("orderNote"));
    if (!opened) {
      // Если блокировщик окон или песочница не дали открыть вкладку,
      // показываем обычную ссылку — клик по ней открывает вкладку всегда.
      telegramLink.hidden = false;
      orderHint.textContent = t("orderHintBlocked");
      orderHint.hidden = false;
    }
  }

  placeOrderBtn.addEventListener("click", handleOrder);
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();
    handleOrder();
  });

  /* --- Запуск --- */

  cart = loadCart();
  applyStaticLang();
  renderMenu();
  syncMethodUI();
  renderCart();
})();
