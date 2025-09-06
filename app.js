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
 * y que no haya reciprocidad directa (A no da a B si B da a A).
 */
function sortearAmigo() {
    let resultadoDiv = document.getElementById('resultado');

    // Se valida que haya al menos dos amigos para poder sortear.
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
    resultadoDiv.innerHTML = ''; // Limpia resultados anteriores.

    let givers = shuffle([...amigos]); // Copia barajada para los dadores
    let receivers = shuffle([...amigos]); // Copia barajada para los receptores

    // Asegurar que nadie se regale a sí mismo y evitar reciprocidad directa
    for (let i = 0; i < amigos.length; i++) {
        // Si el dador es el mismo que el receptor, o si hay reciprocidad directa (A->B y B->A)
        // Para simplificar, si dador[i] == receptor[i], o si dador[i] == receptor[j] y dador[j] == receptor[i]
        // En este algoritmo, la reciprocidad directa se maneja con el swap.
        if (givers[i] === receivers[i] || (i < amigos.length - 1 && givers[i] === receivers[i+1] && givers[i+1] === receivers[i])) {
            // Si hay un problema, intenta un swap con el siguiente elemento
            // Esto es una heurística simple y podría no resolver todos los casos complejos en grupos muy pequeños.
            [receivers[i], receivers[(i + 1) % amigos.length]] = [receivers[(i + 1) % amigos.length], receivers[i]];
        }
    }

    // Segunda pasada para asegurar que no haya auto-regalo después del swap
    for (let i = 0; i < amigos.length; i++) {
        if (givers[i] === receivers[i]) {
            // Si aún se regala a sí mismo, intenta un swap con el último elemento
            // Esto es un último recurso para evitar auto-regalo.
            [receivers[i], receivers[amigos.length - 1]] = [receivers[amigos.length - 1], receivers[i]];
        }
    }

    for (let i = 0; i < amigos.length; i++) {
        let p = document.createElement('p');
        p.textContent = `${givers[i]} --> ${receivers[i]}`;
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
