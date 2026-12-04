const product = {
  id: 1,
  name: "Laptop",
  price: 85000,
  category: "Electronics",
};

const jsonString = JSON.stringify(product);
document.getElementById("jsonOutput").textContent = jsonString;

const parsedProduct = JSON.parse(jsonString);
document.getElementById("parsedOutput").textContent =
  "ID: " +
  parsedProduct.id +
  ", Name: " +
  parsedProduct.name +
  ", Price: " +
  parsedProduct.price +
  ", Category: " +
  parsedProduct.category;

document.getElementById("updatePrice").addEventListener("click", function () {
  parsedProduct.price = 80000;
  document.getElementById("updatedOutput").textContent =
    "Updated product: " + JSON.stringify(parsedProduct);
});
