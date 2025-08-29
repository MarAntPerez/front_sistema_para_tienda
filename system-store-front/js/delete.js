const productId = localStorage.getItem("productId");
const productName = localStorage.getItem("productName");
const productAmount = localStorage.getItem("productAmount");
let products = [];

document.addEventListener("DOMContentLoaded", () => {
  const id = sessionStorage.getItem("id");
  console.log(id);

  if (!id) {
    sessionStorage.clear();
    window.location.assign("index.html");
  }

  document.getElementById("product-id").textContent = productId;
  document.getElementById("product-name").textContent = productName;
  document.getElementById("product-amount").textContent = productAmount;
  products = fetchProductsFromAPI();
});

async function fetchProductsFromAPI() {
  const url = "http://localhost:3000/products/search";
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("id"),
      },
    });

    if (!response.ok) throw new Error("No fue posdible conectarse");

    const data = await response.json();
    localStorage.setItem("products", JSON.stringify(data));
    console.log("Productos cargados desde la API");
    return data;
  } catch (error) {
    console.log("No se pudo conectar con la API, usando localStorage");
    const fallback = localStorage.getItem("products");
    return fallback ? JSON.parse(fallback) : [];
  }
}

function backProductsWindow() {
  window.location.assign("../products.html");
}

async function deleteProduct() {
  const amountText = document.getElementById("delete-amount").value;
  console.log("entra a funcion");
  console.log(amountText);
  const query = productId.trim();
  if (amountText !== "" && amountText !== "Ingrese la cantidad a eliminar") {
    if (parseInt(productAmount) < parseInt(amountText)) {
      document.getElementById("error-message").textContent =
        "No puede eliminar mas productos de los que existen";
    } else if (parseInt(amountText) < 1) {
      document.getElementById("error-message").textContent =
        "No se pueden eliminar productos negativos";
    } else {
      const product = {
        id: productId,
        name: localStorage.getItem("productName"),
        amount: parseInt(productAmount) - parseInt(amountText),
      };

      try {
        const response = await fetch(
          `http://localhost:3000/products/delete?id=${encodeURIComponent(
            query
          )}`,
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
    }
  } else {
    document.getElementById("error-message").textContent =
      "Aun no se ha ingresado ninguna cantidad";
  }
}
