var a=300
document.write("<h1>RESULT 2025-26</h1>")
document.write("<h2>MAX MARKS: "+a+"</h2>")
var b=+prompt("ENTER YOUR MARKS OF MATHEMATICS FROM 100:")
var c=+prompt("ENTER YOUR MARKS OF SCIENCE FROM 100:")
var d=+prompt("ENTER YOUR MARKS OF ENGLISH FROM 100:")
var e=b+c+d
document.write("<h2>OBTAINED MARKS: "+e+"</h2>")
var f=e/a*100
document.write("<h2>PERCENTAGE: "+f+"%</h2>")
if(f>=80){
    document.write("<h2>GRADE: A-one</h2>")
    document.write("<h2>REMARKS: EXCELLENT</h2>")
}else if(f>=70){
    document.write("<h2>GRADE: A</h2>")
    document.write("<h2>REMARKS: GOOD</h2>")
}else if(f>=60){
    document.write("<h2>GRADE: B</h2>")
    document.write("<h2>REMARKS: YOU NEED TO IMPROVE</h2>")
}else if(f<60){
    document.write("<h2>GRADE: FAIL</h2>")
    document.write("<h2>REMARKS: SORRY</h2>")
}