const numpad = document.querySelectorAll(".number");
const operator = document.querySelectorAll(".operator");
const screen = document.querySelector(".screen");
const OPERATIONS = ["+", "-", "/", "x"];

let expression = [""];

function writeOperation(content) {
    if (expressionToStr().length <= 6) {
        // if there's a num to operate on
        if (expression[expression.length - 1] != "") {
            expression.push(content);
            expression.push("");
        }
        screen.textContent = expressionToStr();
    }
}

function expressionToStr() {
    return expression.toString().replaceAll(",", "").replaceAll("/", "÷").replaceAll("x", "×");
}

numpad.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (expressionToStr().length <= 6) {
            if (!(btn.id === "decimal" && expression[expression.length - 1].includes("."))) {
                expression[expression.length - 1] += btn.textContent;
                screen.textContent = expressionToStr();
            }
            
        }
    });
});

operator.forEach((btn) => {
    btn.addEventListener("click", () => {
        switch (btn.id) {
            case "add": writeOperation("+"); break;
            case "subtract": writeOperation("-"); break;
            case "divide": writeOperation("/"); break;
            case "multiply": writeOperation("×"); break;
        }
    })
})

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    screen.textContent = "";
    expression = [""];
});

const del = document.getElementById("delete");
del.addEventListener("click", () => {
    if (expression[expression.length - 1] != "") {
        expression[expression.length - 1] = expression[expression.length - 1].substring(
                                                0, expression[expression.length - 1].length - 1);
    }
    screen.textContent = screen.textContent.substring(0, screen.textContent.length - 1);
});

const negate = document.getElementById("negate");
negate.addEventListener("click", () => {
    if (expression[expression.length - 1] != "") {
        expression[expression.length - 1] = "-" + expression[expression.length - 1];
    }
    else if (expression[expression.length - 1][0] === "-") {
        expression[expression.length - 1] = expression[expression.length - 1].substring(1, expression.length - 1);
    }
    screen.textContent = expressionToStr();
});