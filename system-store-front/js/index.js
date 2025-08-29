let serverOnline = false;

async function checkServerConnection() {
  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "OPTIONS",
    });

    if (response.ok) {
      console.log("Servidor conectado");
      serverOnline = true;
    } else {
      throw new Error("Respuesta no OK");
    }
  } catch (error) {
    console.warn("No se pudo conectar con el servidor");
    serverOnline = false;

    const errorMessage = document.getElementById("error-message");
    if (errorMessage) {
      errorMessage.textContent =
        "No fue posible iniciar la conexión. Modo offline.";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  sessionStorage.clear();
  checkServerConnection();
});

const usernameD = "admin";
const pswD = "1234";

async function verifyUser() {
  const username = document.getElementById("username");
  const psw = document.getElementById("psw");
  const errorMessage = document.getElementById("error-message");

  const usernameText = username.value.trim();
  const pswText = psw.value.trim();

  if (
    !usernameText ||
    !pswText ||
    usernameText === "Ingrese su nombre de usuario" ||
    pswText === "Ingrese su contraseña"
  ) {
    errorMessage.textContent = "Usuario o contraseña imncorrectos";
    return;
  }

  if (!serverOnline) {
    errorMessage.textContent =
      "No fue posible iniciar la conexión. Modo offline.";
    return;
  }

  if (usernameText === usernameD && pswText === pswD) {
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: usernameText, psw: pswText }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        sessionStorage.setItem("username", usernameText);
        sessionStorage.setItem("id", data.token);

        window.location.assign("profile.html");
      } else {
        errorMessage.textContent =
          data.details || "Usuario o contraseña incorrectos";
      }
    } catch (error) {
      errorMessage.textContent = "Error de conexión al iniciar sesión";
    }
  } else {
    errorMessage.textContent = "Usuario o contraseña incorrectos";
  }
}
