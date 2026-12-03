$(function () {
  function getRandomHexColor() {
    const randomInt = Math.floor(Math.random() * 16777216);
    return "#" + randomInt.toString(16).padStart(6, "0");
  }

  $("#change-color-btn").on("click", function () {
    $("body").css("background-color", getRandomHexColor());
  });
});
