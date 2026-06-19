function checkEvenOdd() {
    var number = document.getElementById("number").value;
    var result = document.getElementById("result");

    if (number % 2 == 0) {
        result.innerHTML = number + " is an even number.";
    } else {
        result.innerHTML = number + " is an odd number.";
    }
}