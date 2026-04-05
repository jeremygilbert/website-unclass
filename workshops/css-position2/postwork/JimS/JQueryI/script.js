/*This is a JavaScript file*/

/*-----
	Our goals today:
		1. Add a fade effect to front/back navigation
		2. Add fade effects on the thumbnails

	A few useful pieces of vocab:

	JavaScript: addEventListener, getAttribute, setAttribute, function, if/else
	jQuery: fadeTo, selectors, objects
-----*/


/////////////***JAVASCRIPT VARIABLES***///////////
var photo = document.getElementById("photo");
var thumb1 = document.getElementById("thumb1");
var thumb2 = document.getElementById("thumb2");
var thumb3 = document.getElementById("thumb3");
var thumb4 = document.getElementById("thumb4");

var nextButton = document.getElementById("next");
var prevButton = document.getElementById("back");
var caption = document.getElementById("caption");
var headline = document.getElementById("headline");

//***Variables containing JQuery Objects***//////

var $photo = $("#photo");

console.log(photo);
console.log($photo);

console.log(thumb1);

//////////***LISTENERS***/////////////

nextButton.addEventListener("click",fadePhoto);
prevButton.addEventListener("click",rewindPhoto);
thumb1.addEventListener("click",showPhoto1);
thumb2.addEventListener("click",showPhoto2);
thumb3.addEventListener("click",showPhoto3);
thumb4.addEventListener("click",showPhoto4);


//////////***HANDLERS AND FUNCTIONS***///////// 

function fadePhoto(){
	$photo.fadeTo("slow",0, changePhoto);
}

function changePhoto(){
	var source = photo.getAttribute("src");
	console.log(source);
	$photo.fadeTo("slow",1);
	if (source==="images/full1.jpg"){
		photo.setAttribute("src","images/full2.jpg");
	}
	else if(source==="images/full2.jpg"){
		photo.setAttribute("src","images/full3.jpg");
	}
	else if(source==="images/full3.jpg"){
		photo.setAttribute("src","images/full4.jpg")
	}
}

function rewindPhoto(){
	$photo.fadeTo("slow",0, backPhoto);
}
function backPhoto(){
	var source = photo.getAttribute("src");
	console.log(source);
	$photo.fadeTo("slow",4);
	if(source==="images/full4.jpg"){
		photo.setAttribute("src","images/full3.jpg");
	}
	else if(source==="images/full3.jpg"){
		photo.setAttribute("src","images/full2.jpg");
	}
	else if(source==="images/full2.jpg"){
		photo.setAttribute("src","images/full1.jpg")
	}
}
/*function changePhoto(){
	photo.setAttribute("src","images/full2.jpg");
	$photo.fadeTo("slow",1);
	}

function rewindPhoto(){
	photo.setAttribute("src","images/full1.jpg");
	}
	
function showPhoto1(){
	photo.setAttribute("src","images/full1.jpg");
	}
	
function showPhoto2(){
	photo.setAttribute("src","images/full2.jpg");
	}

function showPhoto3(){
	photo.setAttribute("src","images/full3.jpg");
	}
	
function showPhoto4(){
	photo.setAttribute("src","images/full4.jpg");
	}
*/