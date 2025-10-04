const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');

// ⚠️ thay bằng config trong Firebase Project Settings → Web app
const firebaseConfig = {
  apiKey: 'AIzaSyCUJIzLmUDYnznlBNM32aAxJ5CmxXXexHA',
  authDomain: 'final-project-vung.firebaseapp.com',
  projectId: 'final-project-vung',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function main() {
  try {
    const email = 'quyphat.162@gmail.com'; // tài khoản Firebase
    const password = 'Tranquyphat.1'; // mật khẩu đã set

    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCred.user.getIdToken();

    console.log('👉 Firebase ID Token:', token);
  } catch (err) {
    console.error('Login error:', err);
  }
}

main();
