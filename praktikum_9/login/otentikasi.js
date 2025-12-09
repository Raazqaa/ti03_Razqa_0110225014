let data = [
  { username: "suradhi", password: "123" },
  { username: "andoy", password: "321" },
];

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let check = data.find(
    (user) => user.username === username && user.password === password
  );

  if (check) {
    alert("Login berhasil!!");
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  } else {
    alert("Login gagal!!");
  }
}
