//JS
const themeBtn = document.getElementById("themeBtn");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
}

themeBtn.onclick = () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};
function checkName() {
    let name = document.getElementById("name").value;
    let surname = document.getElementById("surname").value;
    if (name === "") {
        alert("Ввести ім'я!");
    } else {
        alert("Привіт, " + name+', '+surname+'!');
    }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    console.log("Нажата клавиша Enter");
  }
});
const player = document.getElementById("player");
let x = 100;
let y = 100;
const speed = 35;

document.addEventListener("keydown", (e) => {
  if (e.key === "w" || e.key === "W") y -= speed;
  if (e.key === "s" || e.key === "S") y += speed;
  if (e.key === "a" || e.key === "A") x -= speed;
  if (e.key === "d" || e.key === "D") x += speed;


  player.style.left = x + "px";
  player.style.top = y + "px";  
});