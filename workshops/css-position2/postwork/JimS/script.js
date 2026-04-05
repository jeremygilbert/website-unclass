//Pop-Up Browser
//alert("#FreeTebow");
var myName = "Jack Flash"; //keep track of information long term where you can create messages, as in hello, jim
console.log("Emily");
console.log(myName); //variable has to exist before you refer to it
console.log("Hello, " + myName + "!"); //like a printer - write messages - good for debugging - DAMN!
//var thingIt'sCalledInJavaScript = document.getElementById("TheIDInQuestion");
var headline = document.getElementById("headline");
console.log(headline);
var photo = document.getElementById("photobox");
var next = document.getElementById("next");
console.log(next);
console.log(photo);
//ThingIWantToTalkTo.Command(details); - first "" is attribute, second "" is value

//NEW THINGY!!! .addEventListener
next.addEventListener("click",nextPhoto);
function nextPhoto(){
	photo.setAttribute("src","images/full2.jpg");
}
var previous = document.getElementById("previous");
previous.addEventListener("click",previousPhoto);
function previousPhoto(){
	photo.setAttribute("src","images/full1.jpg");
}