const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const resultElement = document.getElementById('result');
const operations = document.getElementById('operations');
const clearButton = document.getElementById('clear');

// Each operation has its own explicit function.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero. Enter a non-zero second number.');
  }
  return a / b;
}

function showMessage(message, isError = false) {
  resultElement.textContent = message;
  resultElement.classList.toggle('error', isError);
}

function calculate(operation) {
  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  // Check empty strings before Number(), because Number('') becomes 0.
  if (firstValue === '' || secondValue === '') {
    showMessage('Please enter both numbers before calculating.', true);
    return;
  }

  const a = Number(firstValue);
  const b = Number(secondValue);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage('Please enter valid finite numbers in both fields.', true);
    return;
  }

  try {
    let answer;

    switch (operation) {
      case '+':
        answer = add(a, b);
        break;
      case '-':
        answer = subtract(a, b);
        break;
      case '*':
        answer = multiply(a, b);
        break;
      case '/':
        answer = divide(a, b);
        break;
      default:
        showMessage('Please choose a valid operation.', true);
        return;
    }

    if (!Number.isFinite(answer)) {
      showMessage('The result is outside the supported numeric range.', true);
      return;
    }

    showMessage(` ${answer} `);
  } catch (error) {
    showMessage(error.message, true);
  }
}

operations.addEventListener('click', event => {
  const button = event.target.closest('button[data-op]');
  if (!button) return;
  calculate(button.dataset.op);
});

clearButton.addEventListener('click', () => {
  firstInput.value = '';
  secondInput.value = '';
  showMessage('Your answer will appear here');
  resultElement.classList.remove('error');
  firstInput.focus();
});
