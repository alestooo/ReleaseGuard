// condiciones.js-Persona 3

(() => {

    "use strict";

    const modelo = window.ModeloAFD;

    const $ = id => document.getElementById(id);

    const cadena = $("cadena");

    // 1. ÁLGEBRA BOOLEANA
    // B = P ∧ S ∧ A

    function evaluarCondicionBooleana(p, s, a) {
        return p && s && a;
    }

    function eventoBooleano(p, s, a) {

        return evaluarCondicionBooleana(p, s, a)
            ? "continuar"
            : "validar_error";
    }

    // 2. ARITMÉTICA MODULAR
    // t ≡ 0 (mod k)

    function calcularResiduo(t, k) {

        if (
            !Number.isSafeInteger(t) ||
            t < 0 ||
            !Number.isSafeInteger(k) ||
            k <= 0
        ) {
            throw new Error(
                "Usa un instante entero no negativo " +
                "y un intervalo entero positivo."
            );
        }

        return t % k;
    }

    function cumpleCongruencia(t, k) {

        return calcularResiduo(t, k) === 0;
    }

    function eventoModular(t, k) {

        return cumpleCongruencia(t, k)
            ? "publicar"
            : "bloquear";
    }

    // 3. OBTENER ESTADO ACTUAL DEL AUTÓMATA

    function obtenerEstadoActual() {

        let estado = modelo.estadoInicial;

        const texto = cadena.value.trim();

        if (!texto) {
            return estado;
        }

        const eventos = texto
            .split(",")
            .map(evento => evento.trim());

        for (const evento of eventos) {

            if (!modelo.SIGMA.includes(evento)) {

                throw new Error(
                    "Evento inválido: " +
                    (evento || "(vacío)")
                );
            }

            estado = modelo.delta(estado, evento);
        }

        return estado;
    }

    // 4. INTEGRACIÓN CON LA FUNCIÓN DE TRANSICIÓN

    function aplicarEvento(evento, requerido) {

        const actual = obtenerEstadoActual();

        if (actual !== requerido) {

            throw new Error(
                `Se requiere ${requerido}; ` +
                `estado actual: ${actual}.`
            );
        }

        const siguiente = modelo.delta(actual, evento);

        cadena.value = cadena.value.trim()
            ? cadena.value.trim() + ", " + evento
            : evento;

        // Reutilizar el simulador de Karina.

        $("ejecutar").click();

        return `δ(${actual}, ${evento}) = ${siguiente}`;
    }

    // 5. MOSTRAR RESULTADOS

    function mostrar(id, mensaje, tipo = "") {

        const salida = $(id);

        salida.textContent = mensaje;

        salida.className =
            "resultado-condicion" +
            (tipo ? " " + tipo : "");
    }

    function evaluarYAplicar(
        id,
        expresion,
        evento,
        requerido,
        cumple
    ) {

        try {

            const transicion = aplicarEvento(
                evento,
                requerido
            );

            mostrar(
                id,
                `${expresion}\n` +
                `Evento: ${evento}\n` +
                `${transicion}`,
                cumple ? "correcto" : "incorrecto"
            );

        } catch (error) {

            mostrar(
                id,
                `${expresion}\n` +
                `Evento calculado: ${evento}\n` +
                `No aplicado: ${error.message}`,
                "aviso"
            );
        }
    }

    // 6. BOTÓN DE ÁLGEBRA BOOLEANA

    $("evaluar-booleana").addEventListener(
        "click",
        () => {

            const p = $("cond-pruebas").checked;

            const s = $("cond-seguridad").checked;

            const a = $("cond-autorizacion").checked;

            const cumple = evaluarCondicionBooleana(
                p,
                s,
                a
            );

            const expresion =
                `${Number(p)} ∧ ` +
                `${Number(s)} ∧ ` +
                `${Number(a)} = ${Number(cumple)}`;

            evaluarYAplicar(
                "resultado-booleana",
                expresion,
                eventoBooleano(p, s, a),
                modelo.Q.Q1,
                cumple
            );
        }
    );

    // 7. BOTÓN DE ARITMÉTICA MODULAR


    $("evaluar-modular").addEventListener(
        "click",
        () => {

            try {

                const tTexto = $("cond-instante")
                    .value.trim();

                const kTexto = $("cond-modulo")
                    .value.trim();

                if (!tTexto || !kTexto) {

                    throw new Error(
                        "Completa ambos campos."
                    );
                }

                const t = Number(tTexto);

                const k = Number(kTexto);

                const residuo = calcularResiduo(t, k);

                const cumple = cumpleCongruencia(t, k);

                const expresion =
                    `${t} mod ${k} = ${residuo}\n` +
                    `Congruencia: ${
                        cumple ? "verdadera" : "falsa"
                    }`;

                evaluarYAplicar(
                    "resultado-modular",
                    expresion,
                    eventoModular(t, k),
                    modelo.Q.Q4,
                    cumple
                );

            } catch (error) {

                mostrar(
                    "resultado-modular",
                    error.message,
                    "aviso"
                );
            }
        }
    );

    // 8. LIMPIAR CONDICIONES MATEMÁTICAS

    function limpiarCondiciones() {

        const controles = [
            "cond-pruebas",
            "cond-seguridad",
            "cond-autorizacion"
        ];

        for (const id of controles) {

            $(id).checked = false;
        }

        $("cond-instante").value = "10";

        $("cond-modulo").value = "5";

        mostrar(
            "resultado-booleana",
            "Pendiente"
        );

        mostrar(
            "resultado-modular",
            "Pendiente"
        );
    }

    $("limpiar-condiciones").addEventListener(
        "click",
        limpiarCondiciones
    );

    $("limpiar").addEventListener(
        "click",
        limpiarCondiciones
    );

    // 9. FUNCIONES PÚBLICAS PARA PRUEBAS

    window.CondicionesAFD = Object.freeze({

        evaluarCondicionBooleana,

        eventoBooleano,

        calcularResiduo,

        cumpleCongruencia,

        eventoModular
    });

})();
