// Navigation
function showSection(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Dark Mode
function toggleDarkMode() { document.body.classList.toggle("dark"); }

// Sample 51 habits
let habits = [];
const types = ["water", "study", "walk", "meditation", "sleep", "read", "sugar", "exercise", "journal", "hobby","paint"];
const names = [
  "Drink Water", "Study 2h", "Morning Walk", "Meditate 15min", "Sleep 7h",
  "Read Book", "No Sugar", "Exercise 30min", "Write Journal", "Practice Hobby","Painting 3h"
];
for (let i = 0; i < 51; i++) {
  habits.push({ name: names[i % 10] + " " + (Math.floor(i / 10) + 1), type: types[i % 10], status: i % 2 === 0 ? "done" : "pending" });
}

// Habit Images (meditation included)
const habitImages = {
  water: "https://tse1.mm.bing.net/th/id/OIP.saKh_JHrpAbOJ3kwXGaI8wHaE7?pid=Api&h=220&P=0",
  study: "https://tse4.mm.bing.net/th/id/OIP.fhxc6iZVUCcZnjNykInzaAHaFj?pid=Api&h=220&P=0",
  walk: "https://img.freepik.com/premium-photo/beautiful-morning-morning-walk-with-dog-park_644830-3529.jpg",
  meditation: "https://tse1.mm.bing.net/th/id/OIP.aFa1vUc8Jjq9tupsEBNNqgHaHa?pid=Api&h=220&P=0",
  sleep: "https://tse1.mm.bing.net/th/id/OIP.wRWUh9M12jhtbmyhxdyCCgHaIX?pid=Api&h=220&P=0",
  read: "https://i.pinimg.com/736x/1f/ab/32/1fab3229ad1fc202c8482429146d4546.jpg",
  sugar: "https://tse3.mm.bing.net/th/id/OIP.o1ka16JAOXWoKmqPlz_p4QHaE8?pid=Api&h=220&P=0",
  exercise: "https://tse3.mm.bing.net/th/id/OIP.-k7vwRy39yi5qL0lR87DZAHaJ2?pid=Api&h=220&P=0",
  journal: "https://tse1.mm.bing.net/th/id/OIP._7WD5_9JTDBTaL1M7dbpswHaHa?pid=Api&h=220&P=0",
  hobby: "https://tse4.mm.bing.net/th/id/OIP.8wcn7NC9baJO3ns0vifRuQHaHn?pid=Api&h=220&P=0",

};

// Render Habits
function renderHabits() {
  const container = document.getElementById('habitsList');
  container.innerHTML = "";
  habits.forEach(h => {
    const div = document.createElement('div');
    div.className = "habit-card";
    div.innerHTML = `<img src="${habitImages[h.type]}" alt="${h.name}"><p>${h.name}</p><p>Status: ${h.status === "done" ? "✅ Done" : "⏳ Pending"}</p>`;
    container.appendChild(div);
  });
}

// Signup/Login (localstorage)
function signupUser() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const pass = document.getElementById('signupPass').value;
  if (!name || !email || !pass) return alert("Fill all fields!");
  localStorage.setItem("habitUser", JSON.stringify({ name, email, pass }));
  alert("Account created! Login now."); showSection('login');
}
function loginUser() {
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  const saved = JSON.parse(localStorage.getItem("habitUser"));
  if (!saved) return alert("No account found. Sign up first!");
  if (email === saved.email && pass === saved.pass) { alert("Login successful!"); showSection('home'); }
  else { alert("Incorrect email/password!"); }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => { renderHabits(); });

// Emoji bounce (front page)
const heroEmoji = document.querySelector(".hero h2 span");
setInterval(() => {
  heroEmoji.style.transform = heroEmoji.style.transform === "translateY(-10px)" ? "translateY(0)" : "translateY(-10px)";
}, 700);
