function gotoAddProduct() {
  window.location.assign("products/add.html");
}

document.addEventListener("DOMContentLoaded", function () {
  const id = sessionStorage.getItem("id");
  console.log(id);

  if (id && id !== null) {
    const storedArray = localStorage.getItem("products");
    const products = JSON.parse(storedArray);

    if (getData()) {
      console.log("Conexion establecida");
    } else {
      fillTable(products);
    }
  } else {
    sessionStorage.clear();
    window.location.assign("index.html");
  }
});

async function getData() {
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

function fillTable(products) {
  const table = document.getElementById("product-table-body");
  products.forEach((product) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.amount}</td>
      <td>$${product.price}</td>
      <td><button class="btn-update" 
      data-id="${product.id}" 
      data-name="${product.name}" 
      data-amount="${product.amount}" 
      data-price="${product.price}">Editar</button></td>
      <td><button class="btn-delete" 
      data-id="${product.id}" 
      data-name="${product.name}" 
      data-amount="${product.amount}">Eliminar</button></td>
    `;

    table.appendChild(row);
  });

  document.querySelectorAll(".btn-update").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const name = button.dataset.name;
      const amount = button.dataset.amount;
      const price = button.dataset.price;

      localStorage.setItem("productId", id);
      localStorage.setItem("productName", name);
      localStorage.setItem("productAmount", amount);
      localStorage.setItem("productPrice", price);

      console.log("Guardado en localStorage:", {
        id,
        name,
        amount,
        price,
      });

      window.location.assign("products/update.html");
    });
  });

  document.querySelectorAll(".btn-delete").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const name = button.dataset.name;
      const amount = button.dataset.amount;

      localStorage.setItem("productId", id);
      localStorage.setItem("productName", name);
      localStorage.setItem("productAmount", amount);

      window.location.assign("products/delete.html");
    });
  });
}
