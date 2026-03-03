const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]



// Création des points du carrousel

const dotsContainer = document.querySelector(".dots");


for (let i = 0; i < slides.length; i++) {
	const dot = document.createElement("div");
	dot.classList.add("dot");

	if (i === 0) {
		dot.classList.add("dot_selected");
	}
	dotsContainer.appendChild(dot);
}


//les éléments à modifier

const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");
const bannerImage = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");
const dots = document.querySelectorAll(".dot");


// Index actuel
let currentIndex = 0;


// Flèche droite

arrowRight.addEventListener("click", () => {

console.log("Vous avez cliqué sur la flèche droite");
currentIndex++;

	if (currentIndex >= slides.length) {
		currentIndex = 0;
	}

	// Changer la source de l'image
	bannerImage.src = "./assets/images/slideshow/" + slides[currentIndex].image;

	// Changer le texte de la bannière
	bannerText.innerHTML = slides[currentIndex].tagLine;

	// Changer le dot actif
	for (let i = 0; i < dots.length; i++) {
		dots[i].classList.remove("dot_selected");
	}
	dots[currentIndex].classList.add("dot_selected");

	// Passer à l'index suivant

	

});


// Flèche gauche
// =====================
arrowLeft.addEventListener("click", () => {

	console.log("Vous avez cliqué sur la flèche gauche");
	// Passer à l'index précédent
	currentIndex--;
	if (currentIndex < 0) {
		currentIndex = slides.length - 1;
	}

	// Changer l'image
	bannerImage.src = "./assets/images/slideshow/" + slides[currentIndex].image;

	// Changer le texte
	bannerText.innerHTML = slides[currentIndex].tagLine;

	// Changer le dot actif
	for (let i = 0; i < dots.length; i++) {
		dots[i].classList.remove("dot_selected");
	}
	dots[currentIndex].classList.add("dot_selected");

	
});

