import G from "./GestioUsuaris.js";

let afegirButton = document.getElementById("afegirButton");
let carregarButton = document.getElementById("carregarUsuaris")
let gestio = new G();

afegirButton.addEventListener("submit", function(event) {
	event.preventDefault();
	let name = document.getElementById("nomPlace")
	let email = document.getElementById("emailPlace")
	gestio.addUser(name.value, email.value);
	name.value = "";
	email.value = "";


	carregarUsuaris()
})

function carregarUsuaris() {
	let cadenaUsuaris = gestio.printUsers();
	let total = document.getElementById("llistaUsuaris")
	total.innerHTML = "";
	cadenaUsuaris.forEach((valor, index) => {
		
		let li = document.createElement("li");
		let p = document.createElement("p");
		let button = document.createElement("button");

		p.classList.add("text-instancia");
		li.classList.add("instancia", "flex");
		button.classList.add("eliminar-button");

		p.textContent = valor;
		button.textContent = "-";

		button.addEventListener("click", function() {
			gestio.delUser(gestio.llistaUsuaris[index].nom);
			carregarUsuaris();
		})

		let done = false;

		li.appendChild(p);
		li.appendChild(button);

		total.appendChild(li);
	})
}


carregarButton.addEventListener("click", function() {
	let cadenaUsuaris = gestio.printUsers();
	let total = document.getElementById("llistaUsuaris")
	total.innerHTML = "";
	cadenaUsuaris.forEach((valor, index) => {
		
		let li = document.createElement("li");
		let p = document.createElement("p");
		let button = document.createElement("button");

		p.classList.add("text-instancia");
		li.classList.add("instancia", "flex");
		button.classList.add("eliminar-button");

		p.textContent = valor;
		button.textContent = "-";

		button.addEventListener("click", function(event) {
			if (!done) {
				gestio.delUser(gestio.llistaUsuaris[index].nom);
				p.style.textDecoration = "line-through"
				done = true;
			}
		})

		let done = false;

		li.appendChild(p);
		li.appendChild(button);

		total.appendChild(li);
	})
})

