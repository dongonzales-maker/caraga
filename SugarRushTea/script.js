function placeOrder() {
  let flavorSelect = document.getElementById("flavor");
  let flavorPrice = parseInt(flavorSelect.value);
  let flavorName = flavorSelect.options[flavorSelect.selectedIndex].text;

  let sizes = document.getElementsByName("size");
  let sizePrice = 0;
  let sizeName = "";

  for (let i = 0; i < sizes.length; i++) {
    if (sizes[i].checked) {
      sizePrice = parseInt(sizes[i].value);
      sizeName = sizes[i].nextSibling.textContent.trim();
    }
  }

  let addons = document.querySelectorAll("input[type='checkbox']");
  let addonTotal = 0;
  let addonList = [];

  addons.forEach(function(item) {
    if (item.checked) {
      addonTotal += parseInt(item.value);
      addonList.push(item.nextSibling.textContent.trim());
    }
  });

  let total = flavorPrice + sizePrice + addonTotal;

  document.getElementById("result").innerHTML =
    "You ordered: " + flavorName + " Milk Tea (" + sizeName + ")<br>" +
    "Add-ons: " + (addonList.length ? addonList.join(", ") : "None") + "<br>" +
    "Total: ₱" + total;
}