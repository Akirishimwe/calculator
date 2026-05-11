const display = document.getElementById('display');
let currentValue = '0';
let previousValue = null;
let operator = null;
let waitingForNext = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(number) {
  if (waitingForNext) {
    currentValue = number;
    waitingForNext = false;
  } else {
    currentValue = currentValue === '0' ? number : currentValue + number;
  }
}

function inputDecimal() {
  if (waitingForNext) {
    currentValue = '0.';
    waitingForNext = false;
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
}

function clearCalculator() {
  currentValue = '0';
  previousValue = null;
  operator = null;
  waitingForNext = false;
}

function toggleSign() {
  if (currentValue !== '0') {
    currentValue = currentValue.startsWith('-') ? currentValue.slice(1) : '-' + currentValue;
  }
}

function inputPercent() {
  currentValue = String(parseFloat(currentValue) / 100);
}

function calculate(nextOperator) {
  const value = parseFloat(currentValue);
  if (operator && waitingForNext) {
    operator = nextOperator;
    return;
  }
  if (previousValue === null) {
    previousValue = value;
  } else if (operator) {
    const result = performCalculation[operator](previousValue, value);
    currentValue = String(result);
    previousValue = result;
  }
  waitingForNext = true;
  operator = nextOperator;
}

const performCalculation = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => b === 0 ? 'Error' : a / b,
};

const buttons = document.querySelector('.buttons');
buttons.addEventListener('click', event => {
  const target = event.target;
  if (!target.matches('button')) return;

  if (target.dataset.number) {
    inputNumber(target.dataset.number);
    updateDisplay();
    return;
  }

  switch (target.dataset.action) {
    case 'decimal':
      inputDecimal();
      break;
    case 'clear':
      clearCalculator();
      break;
    case 'toggle-sign':
      toggleSign();
      break;
    case 'percent':
      inputPercent();
      break;
    case 'add':
    case 'subtract':
    case 'multiply':
    case 'divide':
      calculate(target.dataset.action);
      break;
    case 'equals':
      calculate(null);
      break;
    default:
      break;
  }

  updateDisplay();
});

updateDisplay();
