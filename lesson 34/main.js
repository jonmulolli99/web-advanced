function printnames (){
    document.write("John");
    document.write("<br>");
    setTimeout(function(){document.write("Ana")},3000)
    document.write("Joni")
}
printnames()


var colors = ["red","green","yellow","blue"]


function changeColors(){
    document.querySelector('body').style.background = colors[Math.floor(Math.random()* colors.length())]


var names=["Joni","Elsa","Artian","Diar"]
}

function changeNames(){
   document.querySelector('p').innerHTML.background = names[Math.floor(Math.random()* names.length())]
}

setInterval(changeNames(),1000)
setInterval(changeColors(),1000)

var circle = document.getElementById("Circle")
