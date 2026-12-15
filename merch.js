// DriftWest merch — Fourthwall Storefront API integration (scaffold).
// Fill these in once the Fourthwall shop + products exist:
//   1. Create shop, connect shop.driftwest.net
//   2. Settings > For developers > Storefront API > Create token (ptkn_...)
//   3. Paste token below. It is public by design (ships to browsers).
// Until then the page shows static "Coming soon..." cards.
(function () {
  var FOURTHWALL_STOREFRONT_TOKEN = ""; // ptkn_...
  var FOURTHWALL_SHOP_DOMAIN = "shop.driftwest.net";

  if (!FOURTHWALL_STOREFRONT_TOKEN) return; // coming-soon mode

  // TODO when products are live:
  // - GET https://storefront-api.fourthwall.com/v1/collections/all/products?storefront_token=...
  // - Render product cards into #merch-products (image, name, price, variants)
  // - Cart via Storefront API cart endpoints, checkout redirect to Fourthwall
  // - Fallback: link to https://shop.driftwest.net on any API failure
  window.__driftwestMerch = { domain: FOURTHWALL_SHOP_DOMAIN };
})();
