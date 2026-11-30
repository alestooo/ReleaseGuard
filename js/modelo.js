// modelo.js-Persona 1

// 1. CONJUNTO DE ESTADOS (Q)

const Q = Object.freeze({
    Q0: "q0", // Sin solicitud
    Q1: "q1", // Solicitud registrada
    Q2: "q2", // Validación correcta
    Q3: "q3", // Versión aprobada
    Q4: "q4", // Versión preparada
    Q5: "q5", // Versión publicada
    QR: "qr"  // Estado de rechazo
});

// 2. ALFABETO DE ENTRADA (SIGMA)

const SIGMA = Object.freeze([
    "continuar",
    "validar_error",
    "avanzar",
    "publicar",
    "bloquear"
]);

// 3. ESTADO INICIAL

const estadoInicial = Q.Q0;

// 4. ESTADOS DE ACEPTACION

const estadosAceptacion = Object.freeze([
    Q.Q5
]);

// 5. TABLA DE TRANSICIONES

const tablaTransiciones = Object.freeze({

    // q0: Sin solicitud
    [Q.Q0]: Object.freeze({
        continuar: Q.Q1,
        validar_error: Q.QR,
        avanzar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // q1: Solicitud registrada
    [Q.Q1]: Object.freeze({
        continuar: Q.Q2,
        validar_error: Q.Q0,
        avanzar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // q2: Validación correcta
    [Q.Q2]: Object.freeze({
        continuar: Q.QR,
        validar_error: Q.QR,
        avanzar: Q.Q3,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // q3: Versión aprobada
    [Q.Q3]: Object.freeze({
        continuar: Q.QR,
        validar_error: Q.QR,
        avanzar: Q.Q4,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // q4: Versión preparada
    [Q.Q4]: Object.freeze({
        continuar: Q.QR,
        validar_error: Q.QR,
        avanzar: Q.QR,
        publicar: Q.Q5,
        bloquear: Q.QR
    }),

    // q5: Versión publicada
    [Q.Q5]: Object.freeze({
        continuar: Q.QR,
        validar_error: Q.QR,
        avanzar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // qr: Rechazo absorbente
    [Q.QR]: Object.freeze({
        continuar: Q.QR,
        validar_error: Q.QR,
        avanzar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    })
});

// 6. FUNCION DE TRANSICION (DELTA)

function delta(estadoActual, evento) {

    // Comprobar que el estado exista
    if (!Object.values(Q).includes(estadoActual)) {
        throw new Error("Estado no válido: " + estadoActual);
    }

    // Comprobar que el evento pertenezca al alfabeto
    if (!SIGMA.includes(evento)) {
        throw new Error("Evento no válido: " + evento);
    }

    // Devolver el siguiente estado
    return tablaTransiciones[estadoActual][evento];
}

// 7. COMPROBAR SI UN ESTADO ES DE ACEPTACION

function esEstadoAceptacion(estado) {
    return estadosAceptacion.includes(estado);
}

// 8. COMPROBAR EL DETERMINISMO Y LA COMPLETITUD

function verificarDeterminismo() {

    for (const estado of Object.values(Q)) {

        // Comprobar que cada estado tenga una fila
        if (!tablaTransiciones[estado]) {
            return false;
        }

        for (const evento of SIGMA) {

            // Comprobar que exista una única transición
            const siguienteEstado =
                tablaTransiciones[estado][evento];

            if (!Object.values(Q).includes(siguienteEstado)) {
                return false;
            }
        }
    }

    return true;
}

// 9. EXPONER EL MODELO PARA LOS OTROS ARCHIVOS

window.ModeloAFD = Object.freeze({
    Q,
    SIGMA,
    estadoInicial,
    estadosAceptacion,
    tablaTransiciones,
    delta,
    esEstadoAceptacion,
    verificarDeterminismo
});