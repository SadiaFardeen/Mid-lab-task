function addValue(val) {
    document.getElementById("result").value += val;
}

function clearScreen() {
    document.getElementById("result").value = "";
}

function solve() {
    try {
        let x = document.getElementById("result").value;
        let y = eval(x);
        document.getElementById("result").value = y;
    } catch (e) {
        document.getElementById("result").value = "Error";
    }
}