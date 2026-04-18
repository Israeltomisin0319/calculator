    
    let screen = document.querySelector(".calc-screen");

function appendToScreen(val) {
    if (screen.value === "0" || screen.value === "Error") { 
        screen.value = val;
    } else {
        screen.value += val;
    }
}
function deleteLast() {
    screen.value = screen.value.slice(0, -1);
    
    if (screen.value === "") {
        screen.value = "0";
    }
}
function calculate() {
    try {
        let expression = screen.value.replace(/×/g, '*').replace(/÷/g, '/');
        
        if (expression.trim() !== "") {
            screen.value = eval(expression);
        }
    } catch (err) {
        screen.value = "Error";
    }
}

window.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); 
        calculate();
    }
    if (event.key === 'Backspace') {
        deleteLast();
    }
});