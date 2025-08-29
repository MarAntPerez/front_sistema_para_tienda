document.addEventListener("DOMContentLoaded", function () {
  const id = sessionStorage.getItem("id");
  console.log(id);

  if (!id && id === null) {
    sessionStorage.clear();
    window.location.assign("index.html");
  }
});

function verifyFields() {
  const name = document.getElementById("name").value;
  const amount = document.getElementById("amount").value;
  const price = document.getElementById("price").value;
  const storedArray = localStorage.getItem("products");
  const products = JSON.parse(storedArray);

  if (
    name &&
    amount &&
    price &&
    name !== "Ingrese el nombre del Producto" &&
    amount !== "Ingrese la cantidad del Producto" &&
    price !== "Ingrese el precio del Producto" &&
    amount > 0 &&
    price > 0
  ) {
    let product = {
      id: crypto.randomUUID().toString(),
      name: name,
      amount: amount,
      price: price,
    };
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    const namePlaceholder = document.querySelector("#name");
    const amountPlaceholder = document.querySelector("#amount");
    const pricePlaceholder = document.querySelector("#price");
    namePlaceholder.value = "";
    amountPlaceholder.value = "";
    pricePlaceholder.value = "";
    namePlaceholder.placeholder = "Ingrese el nombre del Producto";
    amountPlaceholder.placeholder = "Ingrese la cantidad del Producto";
    pricePlaceholder.placeholder = "Ingrese el precio del Producto";
    window.location.assign("../products.html");
  } else {
    const errorMessage = document.getElementById("error-message");
    errorMessage.textContent =
      "Error, los campos no ha sido llenados de forma correcta";
  }
}

function goBack() {
  window.location.assign("../products.html");
}
