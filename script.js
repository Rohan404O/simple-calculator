const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let current = '';
let lastResult = '';

keys.addEventListener('click', e => {
  const btn = e.target;
  if (!btn.matches('button')) return;
  const action = btn.dataset.action;
  const value = btn.textContent;

  if (!action) {
    // number or dot
    if (value === '.' && current.includes('.')) return;
    current += value;
    update();
    return;
  }

  if (action === 'clear') {
    current = '';
    lastResult = '';
    update();
    return;
  }

  if (action === 'back') {
    current = current.slice(0, -1);
    update();
    return;
  }

  if (action === 'op') {
    // allow operator after number, replace operator if last char is operator
    if (!current && lastResult) current = lastResult;
    if (/[+\-*/%]$/.test(current)) current = current.slice(0, -1) + value;
    else current += value;
    update();
    return;
  }

  if (action === 'equals') {
    calculate();
    return;
  }
});

function update() {
  display.value = current || lastResult || '0';
}

function calculate() {
  if (!current) return;
  // sanitize: only digits, operators, dot, parentheses
  try {
    // convert % to /100
    const safeExpr = current.replace(/%/g, '/100');
    // disallow invalid characters
    if (/[^0-9+\-*/(). ]/.test(safeExpr)) throw new Error('Invalid input');
    // eslint-disable-next-line no-eval
    const result = eval(safeExpr); 
    lastResult = String(result);
    current = '';
    update();
  } catch (err) {
    display.value = 'Error';
    current = '';
  }
}
