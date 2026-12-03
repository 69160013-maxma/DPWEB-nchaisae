const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-input");
const operatorSelect = document.getElementById("operator-select");
const rightInput = document.getElementById("right-input");

function isNonNegativeInteger(value) {
  return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const leftRaw = leftInput.value;
  const rightRaw = rightInput.value;

  if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
    alert("Error :(");
    return;
  }

  const left = Number(leftRaw.trim());
  const right = Number(rightRaw.trim());
  const op = operatorSelect.value;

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
