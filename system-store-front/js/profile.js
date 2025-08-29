document.addEventListener("DOMContentLoaded", function () {
  const username = sessionStorage.getItem("username");
  const id = sessionStorage.getItem("id");

  if (id && id !== null) {
    const email = username + "@gmail.com";
    const usernameText = document.getElementById("username");
    const emailText = document.getElementById("email");
    usernameText.textContent = username;
    emailText.textContent = email;
    const products = [
      {
        id: crypto.randomUUID().toString(),
        name: "leche",
        amount: 10,
        price: 20,
      },
      { id: crypto.randomUUID().toString(), name: "pan", amount: 25, price: 5 },
      {
        id: crypto.randomUUID().toString(),
        name: "huevo",
        amount: 30,
        price: 2,
      },
    ];
    localStorage.setItem("products", JSON.stringify(products));
  } else {
    console.log("No llega el id");
    sessionStorage.clear();
    window.location.assign("index.html");
  }
});
