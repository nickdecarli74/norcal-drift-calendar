(function () {
  var D = "driftwest-shop.fourthwall.com";
  var V = "36";
  // cat: hoodies | tees | stickers — drives the filter pills.
  // imgs: [back, front] renders a swipe carousel, back first.
  // img: single front-only photo.
  var P = [
    { cat: "hoodies", name: "More Seat Time Hoodie (Black w/ Chrome Balloon)", slug: "more-seat-time-hoodie-black-w-chrome-balloon-2", price: 48.0, imgs: ["assets/merch/hoodie-mst-chrome-back.jpg?v=36", "assets/merch/hoodie-mst-chrome-front.jpg?v=36"] },
    { cat: "hoodies", name: "More Seat Time Hoodie (Black w/ White Balloon)", slug: "more-seat-time-hoodie-black-w-white-balloon-2", price: 48.0, imgs: ["assets/merch/hoodie-mst-white-back.jpg?v=36", "assets/merch/hoodie-mst-white-front.jpg?v=36"] },
    { cat: "hoodies", name: "DW Hoodie (White w/ Red)", slug: "dw-hoodie-white-w-red-2", price: 48.0, imgs: ["assets/merch/hoodie-dw-white-red-back.jpg?v=36", "assets/merch/hoodie-dw-white-red-front.jpg?v=36"] },
    { cat: "tees", name: "More Seat Time Premium Black Oversized Tee", slug: "more-seat-time-premium-black-oversized-tee", price: 36.0, imgs: ["assets/merch/tee-mst-oversized-back.jpg?v=36", "assets/merch/tee-mst-oversized-front.jpg?v=36"], note: "True oversized fit — runs about a size large. Between sizes or want a cleaner fit? Size down. Settles in after the first wash." },
    { cat: "tees", name: "More Seat Time (Black w/ Chrome Balloon)", slug: "more-seat-time-black-w-chrome-balloon", price: 30.0, imgs: ["assets/merch/tee-mst-chrome-back.jpg?v=36", "assets/merch/tee-mst-chrome-front.jpg?v=36"] },
    { cat: "tees", name: "DW Pocket Tee (Black w/ red)", slug: "dw-pocket-tee-black-w-red", price: 30.0, img: "assets/merch/tee-dw-pocket.jpg?v=36" },
    { cat: "tees", name: "DRIFTWEST Chrome Premium Oversized Tee (White)", slug: "driftwest-chrome-premium-tee-white", price: 30.0, img: "assets/merch/tee-chrome-white.jpg?v=36", note: "True oversized fit — runs about a size large. Between sizes or want a cleaner fit? Size down. Settles in after the first wash." },
    { cat: "tees", name: "DW Tee (White w/ Red)", slug: "dw-tee-white-w-red", price: 28.0, imgs: ["assets/merch/tee-dw-white-red-back.jpg?v=36", "assets/merch/tee-dw-white-red-front.jpg?v=36"] },
    { cat: "stickers", name: "DW That Was Sick Sticker", slug: "dw-that-was-sick-sticker", price: 5.0, img: "assets/merch/sticker-dw-that-was-sick.png" },
    { cat: "stickers", name: "240SX Sticker", slug: "240sx-sticker", price: 5.0, img: "assets/merch/sticker-240sx.png" },
    { cat: "stickers", name: "E36 Sticker", slug: "e36-sticker", price: 5.0, img: "assets/merch/sticker-e36.png" },
    { cat: "stickers", name: "350Z Sticker (Black)", slug: "350z-sticker-black", price: 5.0, img: "assets/merch/sticker-350z-black.png" },
    { cat: "stickers", name: "350Z Sticker (Silver)", slug: "350z-sticker-silver", price: 5.0, img: "assets/merch/sticker-350z.png" },
    { cat: "stickers", name: "G35 Sticker", slug: "g35-sticker", price: 5.0, img: "assets/merch/sticker-g35.png" },
    { cat: "stickers", name: "E90 Sticker", slug: "e90-sticker", price: 5.0, img: "assets/merch/sticker-e90.png" },
    { cat: "stickers", name: "E46 Sticker", slug: "e46-sticker", price: 5.0, img: "assets/merch/sticker-e46.png" },
    { cat: "stickers", name: "IS300 Sticker", slug: "is300-sticker", price: 5.0, img: "assets/merch/sticker-is300.png" },
    { cat: "stickers", name: "Miata Sticker", slug: "miata-sticker", price: 5.0, img: "assets/merch/sticker-miata.png" },
    { cat: "stickers", name: "E92 Sticker", slug: "e92-sticker", price: 5.0, img: "assets/merch/sticker-e92.png" },
    { cat: "stickers", name: "DriftWest Hero Logo Sticker", slug: "driftwest-hero-logo-sticker", price: 5.0, img: "assets/merch/sticker-hero-logo.png" }
  ];

  function art(x) {
    var url = "https://" + D + "/products/" + x.slug;
    if (!x.imgs) {
      return '<a class="merch-card-art" href="' + url + '" aria-label="' + x.name + '">' +
        '<img src="' + x.img + "?v=" + V + '" alt="' + x.name + '" loading="lazy" draggable="false"></a>';
    }
    var labels = ["Back", "Front"];
    var slides = x.imgs.map(function (src, i) {
      return '<img src="' + src + "?v=" + V + '" alt="' + x.name + " — " + labels[i].toLowerCase() + ' view" loading="lazy" draggable="false">';
    }).join("");
    var dots = x.imgs.map(function (_, i) {
      return '<button type="button" class="merch-dot' + (i === 0 ? " is-active" : "") +
        '" data-dot="' + i + '" aria-label="Show ' + labels[i].toLowerCase() + ' view"></button>';
    }).join("");
    return '<div class="merch-carousel" data-carousel>' +
      '<a class="merch-slides" href="' + url + '" aria-label="' + x.name + '">' +
      '<span class="merch-track">' + slides + "</span></a>" +
      '<span class="merch-view-label" data-label>BACK</span>' +
      '<span class="merch-swipe-hint" data-hint>SWIPE</span>' +
      '<button type="button" class="merch-arrow merch-arrow-prev" data-prev aria-label="Previous view">&#8249;</button>' +
      '<button type="button" class="merch-arrow merch-arrow-next" data-next aria-label="Next view">&#8250;</button>' +
      '<span class="merch-dots">' + dots + "</span></div>";
  }

  var el = document.getElementById("merch-products");
  el.innerHTML = '<div class="merch-grid">' + P.map(function (x) {
    var url = "https://" + D + "/products/" + x.slug;
    return '<article class="merch-card" data-cat="' + x.cat + '">' + art(x) +
      '<a class="merch-card-body" href="' + url + '">' +
      '<span class="merch-card-name">' + x.name + "</span>" +
      '<span class="merch-card-meta">$' + x.price.toFixed(2) + "</span>" +
      (x.note ? '<span class="merch-card-fit">' + x.note + "</span>" : "") +
      '<span class="merch-soon">BUY</span></a></article>';
  }).join("") + '</div><div class="merch-note">Checkout via Fourthwall.</div>';


  // Category filter pills: All / Hoodies / Tees / Stickers.
  var pills = document.querySelectorAll("[data-filter]");
  var cards = el.querySelectorAll(".merch-card");
  // Pill counts come from the product data, so new pieces stay correct.
  Array.prototype.forEach.call(pills, function (p) {
    var cat = p.getAttribute("data-filter");
    var n = cat === "all" ? P.length : P.filter(function (x) { return x.cat === cat; }).length;
    var badge = p.querySelector(".merch-pill-count");
    if (badge) badge.textContent = n;
  });
  function setFilter(cat) {
    Array.prototype.forEach.call(pills, function (p) {
      var on = p.getAttribute("data-filter") === cat;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(cards, function (c) {
      c.hidden = cat !== "all" && c.getAttribute("data-cat") !== cat;
    });
  }
  Array.prototype.forEach.call(pills, function (p) {
    p.addEventListener("click", function () {
      var cat = p.getAttribute("data-filter");
      setFilter(cat);
      if (history.replaceState) {
        history.replaceState(null, "", cat === "all" ? location.pathname : "#" + cat);
      }
    });
  });
  var startCat = (location.hash || "").replace("#", "");
  if (["hoodies", "tees", "stickers"].indexOf(startCat) !== -1) setFilter(startCat);

  // Carousel behavior: swipe, arrows, dots. A drag/swipe never navigates;
  // a clean tap on the photo still opens the Fourthwall product.
  Array.prototype.forEach.call(el.querySelectorAll("[data-carousel]"), function (box) {
    var track = box.querySelector(".merch-track");
    var link = box.querySelector(".merch-slides");
    var label = box.querySelector("[data-label]");
    var hint = box.querySelector("[data-hint]");
    var dots = box.querySelectorAll("[data-dot]");
    var labels = ["BACK", "FRONT"];
    var idx = 0, startX = null, startY = null, dx = 0, dragged = false;

    function show(i) {
      idx = (i + labels.length) % labels.length;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
      label.textContent = labels[idx];
      Array.prototype.forEach.call(dots, function (d, j) {
        d.classList.toggle("is-active", j === idx);
      });
    }
    function interacted() { if (hint) hint.style.opacity = "0"; }

    box.querySelector("[data-prev]").addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); interacted(); show(idx - 1);
    });
    box.querySelector("[data-next]").addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); interacted(); show(idx + 1);
    });
    Array.prototype.forEach.call(dots, function (d) {
      d.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation(); interacted();
        show(parseInt(d.getAttribute("data-dot"), 10));
      });
    });

    box.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      startX = e.clientX; startY = e.clientY; dx = 0; dragged = false;
    });
    box.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (!dragged && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragged = true;
        track.style.transition = "none";
      }
      if (dragged) {
        var w = box.clientWidth || 1;
        if (Math.abs(dx) > w) dx = Math.sign(dx) * w;
        track.style.transform = "translateX(calc(" + (-idx * 100) + "% + " + dx + "px))";
      }
    });
    function endDrag() {
      if (startX === null) return;
      track.style.transition = "";
      if (dragged) {
        interacted();
        if (dx <= -40) show(idx + 1);
        else if (dx >= 40) show(idx - 1);
        else show(idx);
      }
      startX = null; startY = null;
      // Keep `dragged` set until the click event fires so it can be swallowed.
      setTimeout(function () { dragged = false; }, 0);
    }
    box.addEventListener("pointerup", endDrag);
    box.addEventListener("pointercancel", endDrag);
    link.addEventListener("click", function (e) {
      if (dragged) { e.preventDefault(); e.stopPropagation(); }
    });
    link.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });
})();
