var string = "";
const buttons = document.querySelectorAll(".button");
buttons.forEach((button) => {
  button.addEventListener("click", function calc(e) {
    console.log(e);
    const display = document.querySelector("#display");
    if (e.target.innerHTML == "=") {
      try {
        string = eval(string);
        display.value = string;
      } catch (error) {
        display.value = "Error";
        string = "";
      }
    } else if (e.target.innerHTML == "C") {
      display.value = "";
      string = "";
    } else if (e.target.id == "del" || e.target.parentElement.id == "del") {
      string = string.slice(0, -1);
      display.value = string;
    } else {
      string = string + e.target.innerHTML;
      display.value = string;
    }
  });
});
