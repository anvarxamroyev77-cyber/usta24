// Firebase config - o‘zingizni config bilan almashtiring
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Ro‘yxatdan o‘tish
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    try {
      const userCredential = await auth.createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;
      await db.collection("users").doc(user.uid).set({ name, email, role });
      window.location.href = "dashboard.html";
    } catch (error) {
      alert(error.message);
    }
  });
}

// Kirish
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      await auth.signInWithEmailAndPassword(email, password);
      window.location.href = "dashboard.html";
    } catch (error) {
      alert(error.message);
    }
  });
}

// Dashboard
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    auth.signOut().then(() => {
      window.location.href = "login.html";
    });
  });
}

auth.onAuthStateChanged(user => {
  if (user && document.getElementById("ustaList")) {
    const ustaList = document.getElementById("ustaList");

    db.collection("users").where("role", "==", "usta").onSnapshot(snapshot => {
      ustaList.innerHTML = "";
      snapshot.forEach(doc => {
        const li = document.createElement("li");
        li.textContent = doc.data().name + " (" + doc.data().email + ")";
        ustaList.appendChild(li);
      });
    });

    // Chat
    const chatBox = document.getElementById("chatBox");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");

    db.collection("users").doc(user.uid).get().then(doc => {
      const userData = doc.data();

      chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (chatInput.value.trim() !== "") {
          await db.collection("chat").add({
            text: chatInput.value,
            uid: user.uid,
            name: userData.name,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
          });
          chatInput.value = "";
        }
      });

      db.collection("chat").orderBy("timestamp")
        .onSnapshot(snapshot => {
          chatBox.innerHTML = "";
          snapshot.forEach(doc => {
            const msg = doc.data();
            const div = document.createElement("div");
            div.classList.add("message");
            div.classList.add(msg.uid === user.uid ? "me" : "other");
            div.innerText = `${msg.name}: ${msg.text}`;
            chatBox.appendChild(div);
          });
          chatBox.scrollTop = chatBox.scrollHeight;
        });
    });
  }
});
