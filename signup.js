let signupBtn = document.getElementById("signup");

let signupFuc = async () => {
  let username = document.getElementById("name").value.trim();
  let email_signup = document.getElementById("email_sig").value.trim();
  let password_signup = document.getElementById("password_sig").value.trim();

  if (!username || !email_signup || !password_signup) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Details",
      text: "Please fill in all the fields.",
      confirmButtonText: "OK",
    });
    return;
  }
  if (password_signup.length < 6) {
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
      "https://os-project-server.vercel.app/auth/newuser",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          email: email_signup,
          password: password_signup,
        }),
      }
    );
    const status = data.status;
    const response = await data.json();

    if (data.ok) {
      Swal.fire({
        icon: "success",
        title: "Signup Successful",
        text: `Welcome, ${username}! You can now log in.`,
        confirmButtonText: "Great!",
      });
      document.getElementById("name").value = "";
      document.getElementById("email_sig").value = "";
      document.getElementById("password_sig").value = "";
      setTimeout(() => {
        window.location.href = "index.html";
      }, 3000);
      return;
    }
    if (status === 500) {
      Swal.fire({
        icon: "error",
        title: "Email Already Registered",
        text: "Try logging in or use a different email.",
        confirmButtonText: "OK",
      });
      return;
    }
  } catch (error) {
    console.error("Fetch error:", error);
    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "Unable to connect. Please check your connection.",
    });
  }
};
signupBtn.addEventListener("click", () => {
  signupFuc();
});
