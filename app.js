// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

/**
 * Agrega un amigo a la lista y actualiza la visualización.
 * Realiza validación para asegurar que el nombre no esté vacío.
 */
function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let amigoNombre = amigoInput.value;

    // Se valida que el campo de entrada no esté vacío para evitar añadir nombres en blanco.
    if (amigoNombre.trim() === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }

    amigos.push(amigoNombre);
    amigoInput.value = ''; // Limpia el campo de entrada después de añadir el nombre.
    mostrarAmigos(); // Actualiza la lista visible de amigos.
}

/**
 * Muestra la lista actual de amigos en el HTML.
 * Limpia la lista existente antes de renderizar para evitar duplicados.
 */
function mostrarAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; // Limpia la lista para evitar que se dupliquen los elementos al actualizar.
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

/**
 * Selecciona aleatoriamente un amigo de la lista y muestra el resultado.
 * Realiza validación para asegurar que haya amigos en la lista antes de sortear.
 */
function sortearAmigo() {
    let resultadoDiv = document.getElementById('resultado');

    // Se valida que haya al menos un amigo en la lista para poder sortear.
    if (amigos.length === 0) {
        alert('Por favor, agregue al menos un amigo para sortear.');
        resultadoDiv.innerHTML = ''; // Limpia el resultado si no hay amigos.
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    resultadoDiv.innerHTML = `Amigo sorteado: <strong>${amigoSorteado}</strong>`;
}
