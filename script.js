const display = document.getElementById('display');

function appendtoDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function percent() {
    try {
        display.value = parseFloat(display.value) / 100;
    } catch (error) {
        display.value = "Error";
    }
}

function toggleSign() {
    if (display.value === "") return;

    if (display.value.startsWith("-")) {
        display.value = display.value.substring(1);
    } else {
        display.value = "-" + display.value;
    }
}
