document.write("<h1>Calculator</h1>");
var fnum=+prompt("Enter first number:");
var sign=prompt("Enter operator (+, -, *, /, %):");
var snum=+prompt("Enter second number:");
var sum=fnum+snum;
var differ=fnum-snum;
var multi=fnum*snum;
var div=fnum/snum;
var mod=fnum%snum;
if(sign=="+"){
    document.write("<h1>The sum of "+fnum+" and "+snum+" is "+sum+"</h1>");
}
else if(sign=="-"){
    document.write("<h1>The difference of "+fnum+" and "+snum+" is "+differ+"</h1>");
}
else if(sign=="*"){
    document.write("<h1>The product of "+fnum+" and "+snum+" is "+multi+"</h1>");
}
else if(sign=="/"){
    document.write("<h1>The division of "+fnum+" by "+snum+" is "+div+"</h1>");
}
else if(sign=="%"){
    document.write("<h1>The modulus of "+fnum+" and "+snum+" is "+mod+"</h1>");
}
else{
    document.write("<h1>Invalid operator</h1>");
}