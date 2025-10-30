var secretNum = 45;
var userNum = +prompt("Guess the number betwwen 1 to 100");
if (userNum == secretNum) {
    alert("Bingo, Answer is correct!")
}else if (userNum + 1 == secretNum || userNum - 1 == secretNum ) {
    alert("Close enough to correct number")
}else {
    alert("Wrong")
} 