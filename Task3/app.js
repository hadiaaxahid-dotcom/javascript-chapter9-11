var tr="red";
var ty="yellow";
var tg="green";
var traffic=prompt("Type a traffic light color")
if(traffic==tr){
    document.write("<h1 class='red'>Must Stop</h1>")
}
if(traffic==ty){
    document.write("<h1 class='yellow'>Ready To Move</h1")
}
if(traffic==tg){
    document.write("<h1 class='green'>Move Now</h1>")
}