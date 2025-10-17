document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelector('.calculator-buttons');

    // State variables
    let firstOperand = null;
    let operator = null;
    let waitingForSecondOperand = false;
    let displayValue = '0';

    // Function to update the display
    function updateDisplay() {
        display.value = displayValue;
    }

    // Function to handle number input
    function inputDigit(digit) {
        if (waitingForSecondOperand === true) {
            displayValue = digit;
            waitingForSecondOperand = false;
        } else {
            // Prevent multiple leading zeros, or replace initial zero
            displayValue = displayValue === '0' ? digit : displayValue + digit;
        }
        updateDisplay();
    }

    // Function to handle the decimal point
    function inputDecimal(dot) {
        // Prevent adding multiple decimal points
        if (!displayValue.includes(dot)) {
            displayValue += dot;
        }
        updateDisplay();
    }

    // Function to reset the calculator
    function clearCalculator() {
        displayValue = '0';
        firstOperand = null;
        operator = null;
        waitingForSecondOperand = false;
        updateDisplay();
    }

    // Function to perform the calculation
    function performCalculation(op, first, second) {
        first = parseFloat(first);
        second = parseFloat(second);

        if (isNaN(first) || isNaN(second)) return;

        switch (op) {
            case '+':
                return first + second;
            case '-':
                return first - second;
            case '*':
                return first * second;
            case '/':
                if (second === 0) {
                    alert("Error: Division by zero!");
                    return NaN;
                }
                return first / second;
            default:
                return second;
        }
    }

    // Function to handle operator input
    function handleOperator(nextOperator) {
        const inputValue = parseFloat(displayValue);

        // If an operator is already set and we are waiting for a second operand, 
        // update the operator (e.g., if user presses '+' then '*')
        if (operator && waitingForSecondOperand) {
            operator = nextOperator;
            return;
        }

        // If it's the first time setting the operand
        if (firstOperand === null) {
            firstOperand = inputValue;
        } else if (operator) {
            // Calculate result if previous operator exists
            const result = performCalculation(operator, firstOperand, inputValue);

            if (isNaN(result)) { // Handle division by zero or other errors
                clearCalculator();
                displayValue = 'Error';
            } else {
                displayValue = String(result);
                firstOperand = result;
            }
        }
        
        waitingForSecondOperand = true;
        operator = nextOperator;
        updateDisplay();
    }

    // Main event listener for all button clicks
    buttons.addEventListener('click', (event) => {
        const target = event.target;

        // Ensure a button was clicked
        if (!target.matches('button')) {
            return;
        }

        // Check if the button has a specific action or value
        const action = target.dataset.action;
        const value = target.dataset.value;

        if (action) {
            // IF-ELSE structure for button actions
            if (action === 'clear') {
                clearCalculator();
            } else if (action === 'calculate') {
                // Pressing '=' is the same as performing a calculation with the current operator
                if (operator && firstOperand !== null) {
                    handleOperator(operator); 
                    operator = null; // Clear the operator after equals
                    waitingForSecondOperand = true; // Ready for a new number
                }
            } else {
                // All other data-actions are operators (+, -, *, /)
                handleOperator(value || target.textContent);
            }
            return;
        }

        if (value) {
            if (value === '.') {
                inputDecimal('.');
            } else {
                inputDigit(value);
            }
        }
    });

    // Initialize display
    updateDisplay();
});