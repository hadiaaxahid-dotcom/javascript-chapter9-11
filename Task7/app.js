document.write("<h1>Guess Game!</h1>")
alert("Welcome to the Guess Game. Try to guess the correct number from 1-10!")
var a="7";
var c="8";
var d="6";
var b=prompt("Enter your guess:");
if (b==a){
    document.write("<h2>Congratulations! You guessed the correct number.</h2>")
}else{
    document.write("<h2>Sorry, that's incorrect. The correct number was " + a + ".</h2>")
}
 if(b==c){
    document.write("<h2>So close! The correct number was " + a + ".</h2>")
}else if(b==d){
    document.write("<h2>Almost there! The correct number was " + a + ".</h2>")
}