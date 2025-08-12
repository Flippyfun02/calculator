const numpad = document.querySelectorAll(".number");
const operator = document.querySelectorAll(".operator");
const screen = document.querySelector(".screen");
const clear = document.getElementById("clear");
const del = document.getElementById("delete");
const negate = document.getElementById("negate");
const enter = document.getElementById("enter");
const OPERATIONS = ["+", "-", "/", "x"];

let expression = [""];
let prevResult = null;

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
    return expression.toString().replaceAll(",", "").replaceAll("/", "÷").replaceAll("*", "×");
}

numpad.forEach((btn) => {
    btn.addEventListener("click", () => {
        prevResult = null;
        if (expressionToStr().length <= 6) {
            // only one decimal per term
            if (!(btn.id === "decimal" && expression[expression.length - 1].includes("."))) {
                expression[expression.length - 1] += btn.textContent;
                screen.textContent = expressionToStr();
            }
            
        }
    });
});

operator.forEach((btn) => {
    btn.addEventListener("click", () => {
        // only one operation at a time
        if (expression.length == 3) {
            enter.click();
        }
        // if enter was just clicked, use prev answer
        if (prevResult) {
            expression[0] = prevResult;
            prevResult = null;
        }
        switch (btn.id) {
            case "add": writeOperation("+"); break;
            case "subtract": writeOperation("-"); break;
            case "divide": writeOperation("/"); break;
            case "multiply": writeOperation("*"); break;
        }
    })
})

clear.addEventListener("click", () => {
    screen.textContent = "";
    expression = [""];
});

del.addEventListener("click", () => {
    if (expression[expression.length - 1] != "") {
        expression[expression.length - 1] = expression[expression.length - 1].substring(
                                                0, expression[expression.length - 1].length - 1);
    }
    screen.textContent = screen.textContent.substring(0, screen.textContent.length - 1);
});

negate.addEventListener("click", () => {
    // if enter was just clicked, use prev answer
    if (prevResult) {
        expression[0] = prevResult;
        prevResult = null;
    }
    if (expression[expression.length - 1][0] === "-") {
        expression[expression.length - 1] = expression[expression.length - 1].substring(1, expression[expression.length - 1].length);
    }
    else if (expression[expression.length - 1] != "") {
        expression[expression.length - 1] = "-" + expression[expression.length - 1];
    }
    screen.textContent = expressionToStr();
});

enter.addEventListener("click", () => {
    let expressionStr = expressionToStr().replaceAll("÷", "/").replaceAll("×", "*");
    try {
        prevResult = eval(expressionStr).toString();
        if (!isFinite(prevResult)) {
            throw error;
        }
        if (prevResult.length >= 7) {
            prevResult = Number(prevResult).toPrecision(6).toString();
        }
        expression = [""];
        screen.textContent = prevResult;
    } catch (error) {
        screen.textContent = "Error!";
        expression = [""];
    } 
});