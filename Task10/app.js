var temp=prompt("Enter temperature in Celsius:");
document.write("<h1>What Temperature is Outside?</h1>");
if(temp>40){
    document.write("<h3>It is too hot outside.</h3>");
}else if(temp>30){
    document.write("<h3>The Weather today is Normal.</h3>");
}else if(temp>20){
    document.write("<h3>Today's Weather is cool.</h3>");
}else if(temp>10){
    document.write("<h3>OMG! Today's weather is so Cool.</h3>");
}