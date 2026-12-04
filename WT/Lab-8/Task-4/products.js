const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 85000, stock: 8 },
  { id: 2, name: "Mouse", category: "Electronics", price: 1800, stock: 3 },
  { id: 3, name: "Notebook", category: "Stationery", price: 300, stock: 0 },
  { id: 4, name: "Keyboard", category: "Electronics", price: 3500, stock: 4 },
  { id: 5, name: "Pen Pack", category: "Stationery", price: 250, stock: 12 },
];

function displayProducts() {
  const search = document.getElementById("search").value.toLowerCase().trim();
  const table = document.getElementById("productRows");
  table.replaceChildren();
  let shown = 0;

  for (const product of products) {
    let matchesSearch = product.name.toLowerCase().includes(search);
    const showLowStock = document.getElementById("lowStock").checked;
    if (showLowStock && product.stock >= 5) {
      matchesSearch = false;
    }

    if (matchesSearch) {
      const row = table.insertRow();
      if (product.stock === 0) {
        row.className = "out-of-stock";
      }
      row.insertCell().textContent = product.id;
      row.insertCell().textContent = product.name;
      row.insertCell().textContent = product.category;
      row.insertCell().textContent = product.price;
      row.insertCell().textContent = product.stock;
      shown++;
    }
  }

  document.getElementById("total").textContent =
    "Total products: " + products.length + " | Showing: " + shown;
}

document.getElementById("search").addEventListener("input", displayProducts);
document.getElementById("lowStock").addEventListener("change", displayProducts);
displayProducts();
