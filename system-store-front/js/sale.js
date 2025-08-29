let products = [];

document.addEventListener("DOMContentLoaded", async function () {
  const id = sessionStorage.getItem("id");
  if (!id) {
    sessionStorage.clear();
    window.location.assign("index.html");
    return;
  }

  products = await fetchProductsFromAPI();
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

const storedArray = localStorage.getItem("products");

async function acceptSale() {
  const tableBody = document.querySelector("#products-table tbody");
  const errorMessage = document.getElementById("error-message");
  const rows = tableBody.rows;

  if (rows.length === 0) {
    errorMessage.textContent = "Aún no se agrega ningún producto";
    return;
  }

  const updatedProducts = [];
  let plus = 0;

  for (let i = 0; i < rows.length; i++) {
    const idCell = rows[i].cells[0];
    const amountCell = rows[i].cells[2];
    const amountInput = amountCell.querySelector("input");
    const priceCell = rows[i].cells[3];

    if (!idCell || !amountInput || !amountInput.value || !priceCell) {
      errorMessage.textContent = "Faltan datos en la fila " + (i + 1);
      return;
    }

    const productId = idCell.textContent;
    const amountSold = parseInt(amountInput.value);
    console.log(products);
    const product = products.find((p) => p.id === productId);
    console.log(product);

    if (!product) {
      errorMessage.textContent = "Producto no encontrado en memoria";
      return;
    }

    const newAmount = product.amount - amountSold;

    if (newAmount < 0) {
      errorMessage.textContent = `Cantidad insuficiente para el producto ${product.name}`;
      return;
    }

    updatedProducts.push({
      ...product,
      amount: newAmount,
    });

    const price = parseInt(priceCell.textContent.replace("$", ""));
    plus += amountSold * price;
  }

  try {
    const response = await fetch("http://localhost:3000/sale", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("id"),
      },
      body: JSON.stringify(updatedProducts),
    });

    if (!response.ok) {
      throw new Error("No se pudo realizar la venta");
    }

    products = updatedProducts;
    localStorage.setItem("products", JSON.stringify(products));
    tableBody.innerHTML = "";
    document.getElementById("total-sale").textContent = "Total: $0";
    errorMessage.textContent = "";
  } catch (err) {
    console.error(err);
    errorMessage.textContent = "Error al actualizar productos";
  }
}

function goBack() {
  window.location.assign("products.html");
}

async function addProductDb() {
  const linck = "http://localhost:3000/products/search";
  const headers = {
    Accept: "application/json",
    Authorization: "Bearer " + sessionStorage.getItem("id"),
  };

  try {
    const response = await fetch(linck, {
      method: "GET",
      headers: headers,
    });
    const data = await response.json();
    fillTable(data);
    return true;
  } catch (error) {
    console.log("Error en la conexion");
    return false;
  }
}

function addProduct() {
  const productId = localStorage.getItem("productId");
  const productName = localStorage.getItem("productName");
  const productAmount = localStorage.getItem("productAmount");
  const productPrice = localStorage.getItem("productPrice");

  const errorMessage = document.getElementById("error-message");
  errorMessage.textContent = "";

  if (productId && productId !== null) {
    const tableBody = document.querySelector("#products-table tbody");
    const rows = tableBody.rows;

    for (let i = 0; i < rows.length; i++) {
      const firstCell = rows[i].cells[0];
      if (firstCell && firstCell.textContent === productId) {
        errorMessage.textContent = "El producto ya ha sido agregado...";
        return;
      }
    }

    let newRow = tableBody.insertRow();
    let cellId = newRow.insertCell();
    let cellName = newRow.insertCell();
    let cellAmount = newRow.insertCell();
    let cellPrice = newRow.insertCell();
    let cellButton = newRow.insertCell();
    cellButton.className = "cell-button";

    cellId.textContent = productId;
    cellName.textContent = productName;

    const inputAmount = document.createElement("input");
    inputAmount.id = "product-amount-" + productId;
    inputAmount.type = "number";
    inputAmount.value = "1";
    inputAmount.min = 1;
    inputAmount.max = parseInt(productAmount);
    inputAmount.step = 1;

    inputAmount.addEventListener("input", () => {
      let val = parseInt(inputAmount.value);
      if (isNaN(val) || val < 1) inputAmount.value = 1;
      if (val > parseInt(productAmount)) inputAmount.value = productAmount;
      calculeTotal();
    });

    inputAmount.addEventListener("keypress", (e) => {
      if (!/[0-9]/.test(e.key)) e.preventDefault();
    });

    cellAmount.appendChild(inputAmount);
    cellPrice.textContent = "$" + productPrice;

    const btnRemove = document.createElement("button");
    btnRemove.textContent = "Quitar Producto";
    btnRemove.className = "btn-remove";

    btnRemove.addEventListener("click", function () {
      newRow.remove();
      calculeTotal();
    });

    cellButton.appendChild(btnRemove);

    console.log(productPrice);
    console.log(inputAmount.value);
    calculeTotal();
  }

  const input = document.querySelector("#find-input");
  if (input) {
    input.value = "";
    input.placeholder = "Nombre o ID del Producto";
  }
}

function calculeTotal() {
  const tableBody = document.querySelector("#products-table tbody");
  const rows = tableBody ? tableBody.rows : [];
  let total = 0;

  for (let i = 0; i < rows.length; i++) {
    const amountInput = rows[i].cells[2].querySelector("input");
    const priceText = rows[i].cells[3].textContent;

    if (amountInput && priceText) {
      const amount = parseInt(amountInput.value);
      const price = parseInt(priceText.replace("$", ""));
      total += amount * price;
    }
  }

  const totalSale = document.getElementById("total-sale");
  totalSale.textContent = "Total: $" + total;
}

document.addEventListener("click", function (e) {
  const autocompleteList = document.getElementById("autocomplete-list");
  if (!e.target.matches(".autocomplete *")) {
    autocompleteList.innerHTML = "";
  }
});

async function complete() {
  const textInput = document.getElementById("find-input");
  const listDiv = document.getElementById("autocomplete-list");
  const query = textInput.value.trim();
  listDiv.innerHTML = "";

  console.log(products);

  if (query.length === 0) {
    listDiv.style.display = "none";
    return;
  }

  const headers = {
    Accept: "application/json",
    Authorization: "Bearer " + sessionStorage.getItem("id"),
  };

  const searchById = fetch(
    `http://localhost:3000/products/search?id=${encodeURIComponent(query)}`,
    { headers }
  );
  const searchByName = fetch(
    `http://localhost:3000/products/search?name=${encodeURIComponent(query)}`,
    { headers }
  );

  try {
    const [idRes, nameRes] = await Promise.allSettled([
      searchById,
      searchByName,
    ]);

    let productsList = [];

    if (idRes.status === "fulfilled" && idRes.value.ok) {
      const idData = await idRes.value.json();
      console.log(idData);
      if (idData)
        productsList.push(...(Array.isArray(idData) ? idData : [idData]));
    }

    if (nameRes.status === "fulfilled" && nameRes.value.ok) {
      const nameData = await nameRes.value.json();
      console.log(nameData);
      if (nameData) {
        const nameList = Array.isArray(nameData) ? nameData : [nameData];
        nameList.forEach((item) => {
          if (!productsList.some((p) => p.id === item.id)) {
            productsList.push(item);
          }
        });
      }
    }

    if (productsList.length > 0) {
      console.log(productsList);
      productsList.forEach((item) => {
        const itemList = document.createElement("div");
        itemList.textContent = `${item.id} - ${item.name}`;
        itemList.addEventListener("click", () => {
          textInput.value = item.name;
          listDiv.innerHTML = "";
          localStorage.setItem("productId", item.id);
          localStorage.setItem("productName", item.name);
          localStorage.setItem("productAmount", item.amount);
          localStorage.setItem("productPrice", item.price);
        });
        listDiv.appendChild(itemList);
      });
      listDiv.style.display = "block";
    } else {
      listDiv.style.display = "none";
    }
  } catch (err) {
    console.error("Error al buscar productos:", err);
    listDiv.style.display = "none";
  }
}
