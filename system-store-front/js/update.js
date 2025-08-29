document.addEventListener("DOMContentLoaded", () => {
  const id = sessionStorage.getItem("id");
  console.log(id);

  if (!id && id === null) {
    sessionStorage.clear();
    window.location.assign("index.html");
  }

  const productId = localStorage.getItem("productId");
  const productName = localStorage.getItem("productName");
  const productAmount = localStorage.getItem("productAmount");
  const productPrice = localStorage.getItem("productPrice");

  document.getElementById("product-id").textContent = productId;
  document.getElementById("product-name").textContent = productName;
  document.getElementById("product-amount").textContent = productAmount;
  document.getElementById("product-price").textContent = "$" + productPrice;
});

function backProductsWindow() {
  window.location.assign("../products.html");
}

async function verifyData() {
  const amountText = document.getElementById("new-amount").value;
  const priceText = document.getElementById("new-price").value;
  const productId = localStorage.getItem("productId");
  const query = productId.trim();

  const amount = parseInt(amountText);
  const price = parseFloat(priceText);

  if (
    amountText &&
    priceText &&
    amountText !== "Ingrese la cantidad" &&
    priceText !== "Ingrese el precio"
  ) {
    const product = {
      id: productId,
      name: localStorage.getItem("productName"),
      amount: amount + parseInt(localStorage.getItem("productAmount")),
      price: price,
    };

    try {
      const response = await fetch(
        `http://localhost:3000/products/update?id=${encodeURIComponent(query)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("id"),
          },
          body: JSON.stringify(product),
        }
      );

      if (!response.ok) {
        document.getElementById("error-message").textContent =
          "No fue posible actualizar el producto";
      } else {
        window.location.assign("../products.html");
      }
    } catch (error) {
      console.log(error);
      document.getElementById("error-message").textContent =
        "Error al actualizar el producto";
    }
  } else {
    document.getElementById("error-message").textContent =
      "Los datos ingresados no son correctos";
  }
}
