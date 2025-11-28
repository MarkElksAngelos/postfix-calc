class Infix {
  isOperator(c) {
    return c === "+" || c === "-" || c === "*" || c === "/" || c === "^";
  }

  getPrecedence(operator) {
    switch (operator) {
      case "+":
      case "-":
        return 1;
      case "*":
      case "/":
        return 2;
      case "^":
        return 3;
      default:
        return -1;
    }
  }

  isDigit(c) {
    return c >= "0" && c <= "9";
  }

  InfixtoPostfix(infix) {
    let postfix = "";
    let stack = [];
    let i = 0;

    while (i < infix.length) {
      let current = infix[i];

      // التحقق من الرقم السالب
      if (current === "-" && (i === 0 || infix[i - 1] === "(")) {
        // علامة سالبة للرقم
        postfix += current;
        i++;
        while (
          i < infix.length &&
          (this.isDigit(infix[i]) || infix[i] === ".")
        ) {
          postfix += infix[i];
          i++;
        }
        postfix += " ";
        continue; 
      }


      if (this.isDigit(current) || current === ".") {
        while (
          i < infix.length &&
          (this.isDigit(infix[i]) || infix[i] === ".")
        ) {
          postfix += infix[i];
          i++;
        }
        postfix += " ";
        continue;
      }


      if (current === "(") {
        stack.push(current);
      }


      if (current === ")") {
        while (stack.length > 0 && stack[stack.length - 1] !== "(") {
          postfix += stack.pop() + " ";
        }
        if (stack.length > 0 && stack[stack.length - 1] === "(") {
          stack.pop();
        }
      }


      if (this.isOperator(current)) {
        while (
          stack.length > 0 &&
          stack[stack.length - 1] !== "(" &&
          this.getPrecedence(stack[stack.length - 1]) >=
            this.getPrecedence(current)
        ) {
          postfix += stack.pop() + " ";
        }
        stack.push(current);
      }

      i++;
    }


    while (stack.length > 0) {
      postfix += stack.pop() + " ";
    }

    return postfix.trim();
  }

  evaluate(infix) {
  let postfix = this.InfixtoPostfix(infix); // لازم this
  let stack = [];
  let tokens = postfix.split(/\s+/);

  for (let token of tokens) {
    if (!isNaN(Number(token))) {
      stack.push(Number(token));
    } else {
      let b = stack.pop();
      let a = stack.pop();
      switch (token) {
        case '+': stack.push(a + b); break;
        case '-': stack.push(a - b); break;
        case '*': stack.push(a * b); break;
        case '/': stack.push(a / b); break;
        case '^': stack.push(Math.pow(a, b)); break;
      }
    }
  }

  return stack.pop();
}
}

// اختبار
const obj = new Infix();
const screen = document.querySelector('input[aria-label="screen"]');
const buttons = document.querySelectorAll(".buttons div");

let afterEqual = false; 

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    if (afterEqual) {
      if (value.match(/[0-9.]/)) {
        screen.value = value;
        afterEqual = false;
        return;
      } else if (obj.isOperator(value) || value === "(" || value === ")") {
        afterEqual = false;
      }
    }
    switch (value) {
      case "AC":
        screen.value = "";
        afterEqual = false;
        break;
      case "DEL":
        screen.value = screen.value.slice(0, -1);
        break;
      case "=":
        try {
          screen.value = obj.evaluate(screen.value);
          afterEqual = true;
        } catch (err) {
          screen.value = "Error";
          afterEqual = true;
        }
        break;
      default:
        screen.value += value;
        break;
    }
  });
});
