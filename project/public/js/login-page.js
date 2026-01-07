import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

console.log("login-page.js UČITAN sa URL:", window.location.href);
console.log("Origin:", window.location.origin);

function applyTheme(theme) {
  const link = document.getElementById("themeStylesheet");
  if (!link) return;

  if (!theme) {
    link.href = "";
    return;
  }

  link.href = `css/theme-${theme}.css`;
  console.log("Tema primijenjena:", link.href);
}

try {
  const existingTheme = localStorage.getItem("userTheme");
  console.log("userTheme iz localStorage:", existingTheme);
  applyTheme(existingTheme);
} catch (e) {
  console.warn("localStorage nije dostupan:", e);
}

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginMsg = document.getElementById("loginMsg");
const registerMsg = document.getElementById("registerMsg");

const authStatus = document.getElementById("authStatus");
const statusText = document.getElementById("statusText");
const logoutBtn = document.getElementById("logoutBtn");

const showRegisterBtn = document.getElementById("showRegister");
const showLoginBtn = document.getElementById("showLogin");
const forgotLink = document.getElementById("forgotLink");

if (!loginForm || !registerForm) {
  console.error("Nisu pronađene forme loginForm/registerForm. Provjeri ID-eve u login.html.");
}

if (showRegisterBtn) {
  showRegisterBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (loginMsg) loginMsg.textContent = "";
    if (registerMsg) registerMsg.textContent = "";
    if (loginForm) loginForm.style.display = "none";
    if (registerForm) registerForm.style.display = "block";
    console.log("Prebačeno na REGISTER panel");
  });
}

if (showLoginBtn) {
  showLoginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (loginMsg) loginMsg.textContent = "";
    if (registerMsg) registerMsg.textContent = "";
    if (registerForm) registerForm.style.display = "none";
    if (loginForm) loginForm.style.display = "block";
    console.log("Prebačeno na LOGIN panel");
  });
}

if (forgotLink) {
  forgotLink.addEventListener("click", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail")?.value.trim();
    if (!email) {
      if (loginMsg) loginMsg.textContent = "Unesi e-mail pa klikni ponovo na 'Zaboravljena lozinka?'.";
      return;
    }

    try {
      await sendPasswordResetEmail(window.auth, email);
      if (loginMsg) loginMsg.textContent = "Poslan je link za reset lozinke na e-mail.";
      console.log("Reset lozinke poslan na:", email);
    } catch (err) {
      if (loginMsg) loginMsg.textContent = "Greška: " + (err?.message || "Neuspješno");
      console.error("Reset password greška:", err);
    }
  });
}


if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (loginMsg) loginMsg.textContent = "";

    const email = document.getElementById("loginEmail")?.value.trim();
    const password = document.getElementById("loginPassword")?.value;
    const remember = document.getElementById("rememberMe")?.checked;

    if (!email || !password) {
      if (loginMsg) loginMsg.textContent = "Unesi e-mail i lozinku.";
      return;
    }

    console.log("Pokušaj logina za:", email, "| remember:", remember);

    try {
      await setPersistence(
        window.auth,
        remember ? browserLocalPersistence : browserSessionPersistence
      );

      await signInWithEmailAndPassword(window.auth, email, password);

      const user = window.auth.currentUser;
      console.log("Ulogovan user:", user?.uid, user?.email);

      
      try {
        await user.getIdToken(true);
        console.log("Token osvježen");
      } catch (e2) {
        console.warn("Ne mogu refresh token:", e2);
      }

      if (loginMsg) loginMsg.textContent = "Uspješna prijava! Preusmjeravam...";

      
      try {
        const snap = await getDoc(doc(window.db, "users", user.uid));
        if (snap.exists()) {
          const theme = snap.data().theme || "";
          localStorage.setItem("userTheme", theme);
          console.log("Tema iz Firestore:", theme);
          applyTheme(theme);
        } else {
          console.warn("Nema Firestore dokumenta users/" + user.uid);
        }
      } catch (e3) {
        console.warn("Ne mogu učitati user temu iz Firestore:", e3);
      }

      const target = `${window.location.origin}/profile`;
      console.log("Redirect ide na:", target);
      window.location.assign(target);

    } catch (err) {
      if (loginMsg) loginMsg.textContent = "Greška: " + (err?.message || "Neuspješno");
      console.error("Login greška:", err);
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (registerMsg) registerMsg.textContent = "";

    const fullName = document.getElementById("fullName")?.value.trim();
    const email = document.getElementById("registerEmail")?.value.trim();
    const theme = document.getElementById("theme")?.value || "";
    const password = document.getElementById("registerPassword")?.value;

    if (!fullName || !email || !password) {
      if (registerMsg) registerMsg.textContent = "Popuni sva polja za registraciju.";
      return;
    }

    console.log("Pokušaj registracije:", email, "| theme:", theme);

    try {
      const cred = await createUserWithEmailAndPassword(window.auth, email, password);

      await setDoc(doc(window.db, "users", cred.user.uid), {
        fullName,
        email,
        theme,
        role: "student",
        createdAt: serverTimestamp()
      });

      localStorage.setItem("userTheme", theme);
      applyTheme(theme);

      if (registerMsg) registerMsg.textContent = "Registracija uspješna! Sada se možeš prijaviti.";
      console.log("Registracija OK, UID:", cred.user.uid);

      setTimeout(() => {
        if (registerForm) registerForm.style.display = "none";
        if (loginForm) loginForm.style.display = "block";

        const loginEmail = document.getElementById("loginEmail");
        const loginPassword = document.getElementById("loginPassword");
        if (loginEmail) loginEmail.value = email;
        if (loginPassword) loginPassword.value = "";
        console.log("Vraćeno na LOGIN panel");
      }, 900);

    } catch (err) {
      if (registerMsg) registerMsg.textContent = "Greška: " + (err?.message || "Neuspješno");
      console.error("Register greška:", err);
    }
  });
}

onAuthStateChanged(window.auth, async (user) => {
  console.log("onAuthStateChanged:", user ? `ulogovan (${user.email})` : "nije ulogovan");

  if (!authStatus || !statusText) return;

  if (!user) {
    authStatus.style.display = "none";
    return;
  }

  try {
    const snap = await getDoc(doc(window.db, "users", user.uid));
    const name = snap.exists() ? (snap.data().fullName || "Korisnik") : "Korisnik";
    statusText.textContent = `Prijavljen: ${name} (${user.email})`;
  } catch {
    statusText.textContent = `Prijavljen: ${user.email}`;
  }

  authStatus.style.display = "block";
});

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(window.auth);
      if (authStatus) authStatus.style.display = "none";
      if (loginMsg) loginMsg.textContent = "Odjavljen si.";
      console.log("Odjava OK");
    } catch (err) {
      alert("Greška pri odjavi: " + (err?.message || "Neuspješno"));
      console.error("Logout greška:", err);
    }
  });
}
