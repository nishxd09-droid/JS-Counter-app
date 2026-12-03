let count = 0;

const display = document.getElementById("count");

function update(value) {
  count = value;
  display.textContent = count;
}

document.getElementById("Btn1").addEventListener("click", () => update(count - 1));
document.getElementById("Btn2").addEventListener("click", () => update(0));
document.getElementById("Btn3").addEventListener("click", () => update(count + 1));