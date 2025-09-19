var i = 0;
var txt = 'Tesztelek'; /* The text */
var speed = 50; /* The speed/duration of the effect in milliseconds */
var tempTxt = ""
var iH=true
typeWriter()
function typeWriter() {
    
    // console.log(iH, i)
    if(i === txt.length){
        iH = false
    }

    if(i === 0){
        iH = true
    }
    document.getElementById("test").innerHTML = txt.substring(0, i);
    if (iH) {
    i++;
    setTimeout(typeWriter, speed);
  }
  else {
    i--;
    setTimeout(typeWriter, speed);
  }
}
