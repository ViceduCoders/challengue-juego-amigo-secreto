// Proyecto - Challengue Amigo Secreto
/*************************************/
// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// 1er Paso: Crear un array para almacenar los nombres
let amigos = [];

// 2do Paso: Implementa una función para agregar amigos
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {   // Validando campo vacío
        alert("Porfavor, inserte un nombre.");
        return;
    }

    amigos.push(nombre); // Agrega un amigo al array
    input.value = ""; //Limpia campo de entrada
    actualizarListaAmigos();
}

// 3er Paso: Implementa una función para actualizar la lista de amigos
function actualizarListaAmigos() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";  // Limpia la lista antes de actualizar
    
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// 4to Paso: Implementa una función para sortear los amigos
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSeleccionado = amigos[indiceAleatorio];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>El Amigo secreto es: <strong>${amigoSeleccionado}</strong></li>`
}