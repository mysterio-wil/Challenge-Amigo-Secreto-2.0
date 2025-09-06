// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

/**
 * Guarda la lista actual de amigos en el almacenamiento local del navegador.
 */
function guardarAmigos() {
    localStorage.setItem('amigosSecretos', JSON.stringify(amigos));
}

/**
 * Carga la lista de amigos desde el almacenamiento local del navegador.
 */
function cargarAmigos() {
    const amigosGuardados = localStorage.getItem('amigosSecretos');
    if (amigosGuardados) {
        amigos = JSON.parse(amigosGuardados);
    }
}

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

    // Evitar duplicados en la lista de amigos
    if (amigos.includes(amigoNombre)) {
        alert('Este amigo ya ha sido añadido.');
        amigoInput.value = '';
        return;
    }

    amigos.push(amigoNombre);
    amigoInput.value = ''; // Limpia el campo de entrada después de añadir el nombre.
    guardarAmigos(); // Guarda la lista actualizada de amigos.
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
        let spanNombre = document.createElement('span');
        spanNombre.textContent = amigos[i];
        spanNombre.classList.add('nombre-amigo'); // Añade la clase para estilizar el nombre

        let botonRemover = document.createElement('button');
        botonRemover.textContent = 'X';
        botonRemover.classList.add('boton-remover'); // Añade una clase para estilizar el botón
        botonRemover.onclick = function() { removerAmigo(amigos[i]); };

        li.appendChild(spanNombre);
        li.appendChild(botonRemover);
        lista.appendChild(li);
    }
}

/**
 * Remueve un amigo de la lista.
 * @param {string} nombre - El nombre del amigo a remover.
 */
function removerAmigo(nombre) {
    amigos = amigos.filter(amigo => amigo !== nombre);
    guardarAmigos(); // Guarda la lista actualizada.
    mostrarAmigos(); // Actualiza la visualización.
}

/**
 * Baraja un array utilizando el algoritmo de Fisher-Yates.
 * @param {Array} array - El array a barajar.
 * @returns {Array} El array barajado.
 */
function shuffle(array) {
    let currentIndex = array.length,
        randomIndex;

    // Mientras queden elementos a barajar.
    while (currentIndex !== 0) {
        // Seleccionar un elemento restante.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // E intercambiarlo con el elemento actual.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex],
            array[currentIndex],
        ];
    }

    return array;
}

/**
 * Realiza el sorteo de amigo secreto, asegurando que nadie se regale a sí mismo
 * y que cada persona tenga un único receptor.
 */
function sortearAmigo() {
    let resultadoDiv = document.getElementById('resultado');

    // Se valida que haya al menos dos amigos para poder sortear sin que se regalen a sí mismos.
    if (amigos.length < 2) {
        resultadoDiv.innerHTML = '<p class="error-message">Por favor, agregue al menos dos amigos para sortear.</p>';
        resultadoDiv.style.display = 'block'; // Muestra el div de resultados
        resultadoDiv.classList.add('error-state'); // Añade clase para estilizar el error
        setTimeout(() => {
            resultadoDiv.style.display = 'none';
            resultadoDiv.classList.remove('error-state');
            resultadoDiv.innerHTML = '';
        }, 3000); // Oculta el mensaje de error después de 3 segundos
        return;
    }

    resultadoDiv.classList.remove('error-state'); // Remueve la clase de error si el sorteo es válido
    let amigosBarajados = shuffle([...amigos]); // Crea una copia y la baraja.
    resultadoDiv.innerHTML = ''; // Limpia resultados anteriores.

    for (let i = 0; i < amigos.length; i++) {
        let dador = amigos[i];
        let receptor = amigosBarajados[(i + 1) % amigos.length];

        // Asegura que nadie se regale a sí mismo.
        if (dador === receptor) {
            // Si se regala a sí mismo, re-barajar y reintentar (simple para este caso, en escenarios complejos se necesitaría un algoritmo más robusto).
            // Para evitar bucles infinitos en casos muy específicos (ej. 2 personas), se podría manejar de otra forma.
            sortearAmigo(); // Llama a la función de nuevo para reintentar el sorteo.
            return; // Sale de la ejecución actual.
        }

        let p = document.createElement('p');
        p.textContent = `${dador} --> ${receptor}`;
        resultadoDiv.appendChild(p);
    }
    resultadoDiv.style.display = 'block'; // Muestra el div de resultados después del sorteo
}

/**
 * Limpia la lista de amigos, el almacenamiento local y los resultados del sorteo.
 */
function limpiarLista() {
    amigos = []; // Vacía el array de amigos.
    localStorage.removeItem('amigosSecretos'); // Elimina los amigos del almacenamiento local.
    mostrarAmigos(); // Actualiza la visualización para mostrar una lista vacía.
    document.getElementById('resultado').innerHTML = ''; // Limpia el resultado del sorteo.
    document.getElementById('resultado').style.display = 'none'; // Oculta el div de resultados
    document.getElementById('resultado').classList.remove('error-state'); // Remueve la clase de error
}

// Carga los amigos al iniciar la aplicación y los muestra.
cargarAmigos();
mostrarAmigos();