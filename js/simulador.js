// Persona 2: funcionamiento del simulador.
const modeloSimulador = window.ModeloAFD;
const campoCadena = document.getElementById('cadena');

// Crear un botón por cada evento del alfabeto.
for (let evento of modeloSimulador.SIGMA) {
    let boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = evento;
    boton.style.margin = '4px';
    boton.addEventListener('click', function () {
        if (campoCadena.value.trim() === '') {
            campoCadena.value = evento;
        } else {
            campoCadena.value += ', ' + evento;
        }
        ejecutarSimulador();
    });
    document.getElementById('eventos-simulador').appendChild(boton);
}

function ejecutarSimulador() {
    let cadena = campoCadena.value.trim();
    let eventos = [];
    let estado = modeloSimulador.estadoInicial;
    let recorrido = [estado];

    if (cadena !== '') {
        eventos = cadena.split(',');
    }

    // Validar todos los símbolos antes de recorrer la cadena.
    for (let i = 0; i < eventos.length; i++) {
        eventos[i] = eventos[i].trim();
        if (!modeloSimulador.SIGMA.includes(eventos[i])) {
            document.getElementById('recorrido').textContent = '—';
            document.getElementById('estado-final').textContent = '—';
            document.getElementById('aceptacion').textContent = 'Evento no válido: ' + (eventos[i] || '(vacío)');
            return;
        }
    }

    // Procesar la cadena completa, desde el estado inicial.
    for (let evento of eventos) {
        estado = modeloSimulador.delta(estado, evento);
        recorrido.push(estado);
    }

    document.getElementById('recorrido').textContent = recorrido.join(' → ');
    document.getElementById('estado-final').textContent = estado;

    if (modeloSimulador.esEstadoAceptacion(estado)) {
        document.getElementById('aceptacion').textContent = 'Cadena aceptada';
    } else {
        document.getElementById('aceptacion').textContent = 'Cadena no aceptada';
    }
}

function limpiarSimulador() {
    campoCadena.value = '';
    document.getElementById('recorrido').textContent = modeloSimulador.estadoInicial;
    document.getElementById('estado-final').textContent = '—';
    document.getElementById('aceptacion').textContent = 'Pendiente';
}

document.getElementById('ejecutar').addEventListener('click', ejecutarSimulador);
document.getElementById('limpiar').addEventListener('click', limpiarSimulador);
