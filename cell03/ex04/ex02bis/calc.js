$(function () {
  function isNonNegativeInteger(value) {
    return /^\d+$/.test(value.trim());
  }

  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const leftRaw = $("#left-input").val();
    const rightRaw = $("#right-input").val();

    if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
      alert("Error :(");
      return;
    }

    const left = Number(leftRaw.trim());
    const right = Number(rightRaw.trim());
    const op = $("#operator-select").val();

    if ((op === "/" || op === "%") && right === 0) {
      alert("It’s over 9000!");
      return;
    }

    let result;
    switch (op) {
      case "+":
        result = left + right;
        break;
      case "-":
        result = left - right;
        break;
      case "*":
        result = left * right;
        break;
      case "/":
        result = left / right;
        break;
      case "%":
        result = left % right;
        break;
      default:
        alert("Error :(");
        return;
    }

    console.log(result);
    alert(result);
  });

  setInterval(function () {
    alert("Please, use me...");
  }, 30000);
});
