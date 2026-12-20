// ====== உங்கள் விவரங்கள் / Your details ======
const shopNumber = "94725251068";   // WhatsApp number (country code, no 0)

// min = குறைந்த விலை, max = அதிக விலை, unit = அலகு (page / binding)
const prices = {
  "Photo Copy":   { min: 10, max: 10, unit: "" },
  "B/W Print":    { min: 10, max: 10, unit: "" },
  "Colour Print": { min: 20, max: 35, unit: "" },
  "Tape Binding (Transparent front + Black back)": { min: 110, max: 110, unit: "" },
   "Coustomize Name Sticker Printing":   { min: 100, max: 100, unit: "" }
};


function formatPrice(min, max) {
  if (min === max) {
    return "Rs. " + min;
  }
  return "Rs. " + min + " - " + max;
}

const table = document.getElementById("price-table");
const select = document.getElementById("type");
const orderSelect = document.getElementById("order-type");

for (const item in prices) {
  const p = prices[item];
  table.innerHTML += `<tr><td>${item}</td><td>${formatPrice(p.min, p.max)} / ${p.unit}</td></tr>`;
  select.innerHTML += `<option value="${item}">${item}</option>`;
  orderSelect.innerHTML += `<option value="${item}">${item}</option>`;
}

// Calculator
document.getElementById("calc-btn").addEventListener("click", function () {
  const p = prices[select.value];
  const qty = Number(document.getElementById("pages").value);
  document.getElementById("result").textContent =
    "Total / மொத்தம்: " + formatPrice(p.min * qty, p.max * qty);
});

// Order form -> WhatsApp
document.getElementById("order-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const type = orderSelect.value;
  const qty = Number(document.getElementById("order-pages").value);
  const notes = document.getElementById("notes").value;
  const p = prices[type];

  const message =
    "Hello DM_Prints!\n" +
    "Name: " + name + "\n" +
    "Service: " + type + "\n" +
    "Quantity: " + qty + " " + p.unit + "(s)\n" +
    "Estimated total: " + formatPrice(p.min * qty, p.max * qty) + "\n" +
    "Notes: " + (notes || "-");

  window.open(
    "https://wa.me/" + shopNumber + "?text=" + encodeURIComponent(message),
    "_blank"
  );
});