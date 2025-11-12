// Cache the DOM
var button = document.getElementById("button")

var nume = document.getElementById("nume")

var prenume = document.getElementById("prenume")

var experiente = document.getElementById("experiente")

var img = document.querySelector("img")

var body = document.querySelector("body")

var email = document.getElementById("email")

var an = document.getElementById("anNastere")

const d = new Date()
var year = d.getFullYear()

// Add event listener to button
button.addEventListener("click", altaViata)
an.addEventListener("mouseover", displayAge)


// Define function
function displayAge() {
	an.innerHTML = year - an.innerHTML
}
function altaViata() {
	nume.innerHTML = "Alcolist"
	prenume.innerHTML = "Anonim"
	email.innerHTML = "Pasionat de tot ce inseamna bere"
	experiente.innerHTML = "experiente<ul><li>oboseala</li><li>nelamuriri</li></ul>"
	img.src = "bere.jpg"
	img.style.opacity = "70%"
	img.style.height = "400px"
	img.style.width = "500px"
	img.style.border = "3px solid black"
	
	body.style.backgroundImage = "url('hamei.jpg')"
	body.style.backgroundSize = "cover"
	body.style.backgroundRepeat = "no-repeat"
	body.style.backgroundPosition = "center"
	body.style.backgroundAttachment = "fixed"

	body.style.fontFamily = "Montserrat"


}
