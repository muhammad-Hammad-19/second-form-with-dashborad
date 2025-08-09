let btn_login = document.getElementById("btn-login");
let loginFuc = async () => {
  const username = document.getElementById("login_username").value.trim();
  const password = document.getElementById("login_password").value.trim();

  if (!username || !password) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Details",
      text: "Please fill in all the fields.",
      confirmButtonText: "OK",
    });
    return;
  }
  if (password.length < 6) {
    Swal.fire({
      icon: "error",
      title: "Weak Password",
      text: "Password must be at least 6 characters long.",
      confirmButtonText: "OK",
    });
    return;
  }
  try {
    let data = await fetch(
      "https://os-project-server.vercel.app/auth/existinguser",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      }
    );
    let response = await data.json();
    console.log(response);
    if (response.token) {
      Swal.fire({
        icon: "success",
        title: `Welcome, ${username}!`,
        text: "You have successfully logged in.",
        confirmButtonText: "Continue",
      });
      localStorage.setItem("auth-token", response.token);
      localStorage.setItem("username", username);
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 3000);
    } else {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid email or password. Please try again.",
        confirmButtonText: "Retry",
      });
    }
    document.getElementById("login_username").value = "";
    document.getElementById("login_password").value = "";
  } catch (error) {
    console.error("Fetch error:", error);
    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "Unable to connect. Please check your connection.",
    });
  }
};
btn_login.addEventListener("click", () => {
  loginFuc();
});
