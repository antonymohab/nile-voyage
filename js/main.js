/* =====================================================================
   Nile Voyage - small cart script
   Plain JavaScript, no libraries. Every page works without it; this only
   adds the cart count, the add-to-cart button and the cart totals.
   ===================================================================== */
(function () {
  var KEY = "nilevoyage.cart";
  var DEFAULT_CART = [
    { name: "Nile Cruise: Luxor to Aswan", price: 18500, image: "images/cruise.jpg", qty: 1 }
  ];

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return DEFAULT_CART.slice();
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_CART.slice();
    } catch (e) {
      return DEFAULT_CART.slice();
    }
  }

  function write(cart) {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }

  function money(n) {
    return "EGP " + Math.round(n).toLocaleString("en-US");
  }

  function count(cart) {
    return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function subtotal(cart) {
    return cart.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  }

  function paintBadge() {
    var cart = read();
    var n = count(cart);
    var badges = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = n;
      badges[i].hidden = n === 0;
    }
  }

  function paintCartPage() {
    var list = document.getElementById("cart-items");
    if (!list) return;
    var cart = read();
    var empty = document.getElementById("cart-empty");
    list.innerHTML = "";

    if (!cart.length) {
      if (empty) empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }

    cart.forEach(function (item, index) {
      var row = document.createElement("div");
      row.className = "cart-item";

      var img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;

      var info = document.createElement("div");
      var title = document.createElement("h3");
      title.textContent = item.name;
      var meta = document.createElement("p");
      meta.className = "small";
      meta.textContent = money(item.price) + " per person";

      var qty = document.createElement("div");
      qty.className = "qty";
      var minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "\u2212";
      minus.setAttribute("aria-label", "One fewer");
      var value = document.createElement("span");
      value.textContent = item.qty;
      var plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "One more");
      qty.appendChild(minus);
      qty.appendChild(value);
      qty.appendChild(plus);

      var remove = document.createElement("a");
      remove.href = "#";
      remove.className = "small";
      remove.textContent = "Remove";
      remove.style.marginLeft = "14px";

      var metaRow = document.createElement("div");
      metaRow.style.display = "flex";
      metaRow.style.alignItems = "center";
      metaRow.style.marginTop = "10px";
      metaRow.appendChild(qty);
      metaRow.appendChild(remove);

      info.appendChild(title);
      info.appendChild(meta);
      info.appendChild(metaRow);

      var total = document.createElement("div");
      total.className = "line-total";
      total.textContent = money(item.price * item.qty);

      minus.addEventListener("click", function () {
        var next = read();
        next[index].qty = Math.max(1, next[index].qty - 1);
        write(next);
        paintCartPage();
        paintBadge();
      });
      plus.addEventListener("click", function () {
        var next = read();
        next[index].qty += 1;
        write(next);
        paintCartPage();
        paintBadge();
      });
      remove.addEventListener("click", function (event) {
        event.preventDefault();
        var next = read();
        next.splice(index, 1);
        write(next);
        paintCartPage();
        paintBadge();
      });

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(total);
      list.appendChild(row);
    });

    var sub = subtotal(cart);
    var fee = Math.round(sub * 0.02);
    var total = sub + fee;
    var deposit = Math.round(total * 0.25);
    var set = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = money(value);
    };
    set("sum-subtotal", sub);
    set("sum-fee", fee);
    set("sum-total", total);
    set("sum-deposit", deposit);
  }

  function paintCheckoutPage() {
    var list = document.getElementById("checkout-items");
    if (!list) return;
    var cart = read();
    list.innerHTML = "";
    cart.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "cart-item";
      row.style.gridTemplateColumns = "78px 1fr";
      row.style.paddingTop = "0";
      var img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.style.width = "78px";
      img.style.height = "60px";
      var info = document.createElement("div");
      var title = document.createElement("h3");
      title.style.fontSize = "16px";
      title.textContent = item.name;
      var meta = document.createElement("p");
      meta.className = "small";
      meta.textContent = item.qty + (item.qty > 1 ? " travellers" : " traveller");
      info.appendChild(title);
      info.appendChild(meta);
      row.appendChild(img);
      row.appendChild(info);
      list.appendChild(row);
    });

    var sub = subtotal(cart);
    var fee = Math.round(sub * 0.02);
    var deposit = Math.round((sub + fee) * 0.25);
    var set = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = money(value);
    };
    set("sum-subtotal", sub);
    set("sum-fee", fee);
    set("sum-deposit", deposit);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-add-to-cart]");
    if (!button) return;
    var cart = read();
    var name = button.getAttribute("data-add-to-cart");
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].name === name) existing = cart[i];
    }
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        name: name,
        price: Number(button.getAttribute("data-price")) || 0,
        image: button.getAttribute("data-image") || "images/hero-felucca.jpg",
        qty: 1
      });
    }
    write(cart);
    paintBadge();
    var original = button.textContent;
    button.textContent = "Added to cart";
    button.disabled = true;
    setTimeout(function () {
      button.textContent = original;
      button.disabled = false;
    }, 1600);
  });

  document.addEventListener("DOMContentLoaded", function () {
    paintBadge();
    paintCartPage();
    paintCheckoutPage();
  });
})();
