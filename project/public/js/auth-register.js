import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const form = document.getElementById("registerForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const cred = await createUserWithEmailAndPassword(window.auth, email, password);

    await setDoc(doc(window.db, "users", cred.user.uid), {
      fullName,
      email,
      role: "student",
      createdAt: serverTimestamp()
    });

    msg.textContent = "Uspješna registracija! Preusmjeravam na prijavu...";
    setTimeout(() => window.location.href = "login.html", 1200);

  } catch (err) {
    msg.textContent = "Greška: " + (err?.message || "Neuspješno");
  }
});
