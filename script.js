const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerHTML;

    if (value === "=") {
      try {
        if (expression.trim() === "") return;

        expression = eval(expression).toString();
        input.value = expression;
      } catch (error) {
        input.value = "Error";
        expression = "";

        setTimeout(() => {
          input.value = "";
        }, 1000);
      }
    }

    else if (value === "AC") {
      expression = "";
      input.value = "";
    }

    else if (value === "DEL") {
      expression = expression.slice(0, -1);
      input.value = expression;
    }

    else {
      expression += value;
      input.value = expression;
    }
  });
});