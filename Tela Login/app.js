import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXYfCyokFkhVpmt71dZwUWNNpl14_B8ps",
  authDomain: "aducpd.firebaseapp.com",
  projectId: "aducpd",
  storageBucket: "aducpd.firebasestorage.app",
  messagingSenderId: "634881483779",
  appId: "1:634881483779:web:8bd90eac6330481d1c9a36",
  measurementId: "G-GKFMLR50CH"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


class AuthManager {
  constructor(authInstance) {
    this.auth = authInstance;
  }

  cadastrar(email, senha) {
    const msg = document.getElementById("registerMessage");
    createUserWithEmailAndPassword(this.auth, email, senha).then(res => console.log("OI FOI", res))
      .then(() => {
        msg.style.color = "green";
        msg.textContent = "Cadastro feito com sucesso!";
        setTimeout(() => window.location.href = "index.html", 1500);
      })
      .catch(err => {
        msg.style.color = "red";
        msg.textContent = "Erro: " + err.message;
      });
  }

  logar(email, senha) {
    return this.auth.signInWithEmailAndPassword(email, senha);
  }

  deslogar() {
    return this.auth.signOut();
  }

  verificarUsuario(callback) {
    return this.auth.onAuthStateChanged(callback);
  }
}

const authManager = new AuthManager(auth);


const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("registerEmail").value;
    const senha = document.getElementById("registerPassword").value;
    const msg = document.getElementById("registerMessage");

    msg.textContent = "Cadastrando...";

    authManager.cadastrar(email, senha)
    // .then(() => {
    //   msg.style.color = "green";
    //   msg.textContent = "Cadastro feito com sucesso!";
    //   setTimeout(() => window.location.href = "index.html", 1500);
    // })
    // .catch(err => {
    //   msg.style.color = "red";
    //   msg.textContent = "Erro: " + err.message;
    // });
  });
}


const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginPassword").value;
    const msg = document.getElementById("loginMessage");

    msg.textContent = "Entrando...";

    authManager.logar(email, senha)
      .then(() => {
        msg.style.color = "green";
        msg.textContent = "Login realizado!";
        setTimeout(() => window.location.href = "profile.html", 1000);
      })
      .catch(err => {
        msg.style.color = "red";
        msg.textContent = "Erro: " + err.message;
      });
  });
}


const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

if (userEmail && logoutBtn) {
  authManager.verificarUsuario(user => {
    if (user) {
      userEmail.textContent = `Você está logado como: ${user.email}`;
    } else {
      window.location.href = "index.html";
    }
  });

  logoutBtn.addEventListener("click", () => {
    authManager.deslogar().then(() => window.location.href = "index.html");
  });
}