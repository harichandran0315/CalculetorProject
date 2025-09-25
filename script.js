var display = document.getElementById("keyaction");
var result = document.getElementById("result")

function update(event){
    display.textContent += event.target.textContent
}

function cleardata(){
    display.textContent = "";
    result.textContent = "=";
}

function backspace(){
    display.textContent = display.textContent.slice(0,-1);
}

function calculation(){
    result.textContent = eval(display.textContent);
}