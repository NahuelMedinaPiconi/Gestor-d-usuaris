import G from "./GestioUsuaris.js";

let afegirButton = document.getElementById("afegirButton");
let carregarButton = document.getElementById("carregarUsuaris")
let gestio = new G();

afegirButton.addEventListener("submit", function(event) {
	event.preventDefault();
	let name = document.getElementById("nomPlace")
	let email = document.getElementById("emailPlace")
	if (gestio.comprobarRepetit(name.value.trim(), email.value) == true) {
		gestio.addUser(name.value.trim(), email.value);
	} else {
		alert("Aquest usuari està repetit!");
		return;
	}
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

		li.appendChild(p);
		li.appendChild(button);

		total.appendChild(li);
	})
}