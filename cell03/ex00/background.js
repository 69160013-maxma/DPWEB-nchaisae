const button = document.getElementById("change-color-btn");

function getRandomHexColor() {
  const randomInt = Math.floor(Math.random() * 16777216);
  return "#" + randomInt.toString(16).padStart(6, "0");
}

button.addEventListener("click", function () {
  document.body.style.backgroundColor = getRandomHexColor();
});
