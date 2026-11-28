// modelo.js
// Representación matemática del autómata finito determinista (AFD)
// Subsistema: Publicación controlada de una versión de software.

// 1. CONJUNTO DE ESTADOS (Q)
const Q = Object.freeze({
    Q0: "q0", // Sin solicitud
    Q1: "q1", // Solicitud registrada
    Q2: "q2", // Validación correcta
    Q3: "q3", // Versión aprobada
    Q4: "q4", // Versión preparada
    Q5: "q5", // Versión publicada
    QR: "qr"  // Rechazada o bloqueada
});

// 2. ALFABETO DE ENTRADA (SIGMA)
const SIGMA = Object.freeze([
    "registrar",
    "validar_ok",
    "validar_error",
    "aprobar",
    "preparar",
    "publicar",
    "bloquear"
]);

// 3. ESTADO INICIAL (q0)
const estadoInicial = Q.Q0;

// 4. ESTADOS DE ACEPTACION (F)
const estadosAceptacion = Object.freeze([
    Q.Q5
]);

// 5. TABLA DE TRANSICIONES
const tablaTransiciones = Object.freeze({

    // Estado q0: Sin solicitud
    [Q.Q0]: Object.freeze({
        registrar: Q.Q1,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.QR,
        preparar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // Estado q1: Solicitud registrada
    [Q.Q1]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.Q2,
        validar_error: Q.Q0,
        aprobar: Q.QR,
        preparar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // Estado q2: Validación correcta
    [Q.Q2]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.Q3,
        preparar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // Estado q3: Versión aprobada
    [Q.Q3]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.QR,
        preparar: Q.Q4,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // Estado q4: Versión preparada
    [Q.Q4]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.QR,
        preparar: Q.QR,
        publicar: Q.Q5,
        bloquear: Q.QR
    }),

    // Estado q5: Versión publicada
    [Q.Q5]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.QR,
        preparar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    }),

    // Estado qr: Rechazada o bloqueada
    [Q.QR]: Object.freeze({
        registrar: Q.QR,
        validar_ok: Q.QR,
        validar_error: Q.QR,
        aprobar: Q.QR,
        preparar: Q.QR,
        publicar: Q.QR,
        bloquear: Q.QR
    })
});

// 6. FUNCION DE TRANSICION (DELTA)
function delta(estadoActual, evento) {

    // Verificar que el estado exista
    if (!Object.values(Q).includes(estadoActual)) {
        throw new Error("El estado ingresado no existe: " + estadoActual);
    }

    // Verificar que el evento pertenezca al alfabeto
    if (!SIGMA.includes(evento)) {
        throw new Error("El evento no pertenece al alfabeto: " + evento);
    }

    // Obtener el siguiente estado según la tabla
    return tablaTransiciones[estadoActual][evento];
}

// 7. VERIFICAR SI UN ESTADO ES DE ACEPTACION
function esEstadoAceptacion(estado) {
    return estadosAceptacion.includes(estado);
}

// 8. EXPONER EL MODELO PARA LOS DEMAS ARCHIVOS
window.ModeloAFD = Object.freeze({
    Q,
    SIGMA,
    estadoInicial,
    estadosAceptacion,
    tablaTransiciones,
    delta,
    esEstadoAceptacion
});