function enviarEmai() {
    //Seleccionar los elementos del dom
    const formulario = document.querySelector("#formulario")
    const email = document.querySelector("#email")
    const asunto = document.querySelector("#asunto")
    const mensaje = document.querySelector("#mensaje")
    const btnReset = formulario.querySelector('button[type="reset"]');
    const btnSubmit = formulario.querySelector('button[type="submit"]');

    //Objeto literal para comprobar la validacion
    const cuerpo = {
        email: false,
        asunto: false,
        mensaje: false
    }
    //Expresion regular para ver si el email es valido
    const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;

    //COMPROBAR SI TODOS LOS CAMPOS SON CORRECTOS
    function comprobarFormulario() {
        // Comprobar si todos los campos son correctos
        const valido = Object.values(cuerpo).every(valor => valor === true);

        // Habilitar o deshabilitar botón Enviar
        btnSubmit.disabled = !valido;

        // Añadir o quitar la clase opacity-50
        btnSubmit.classList.toggle('opacity-50', !valido);


    }

    //MOSTRAR MENSAJES DE ERROR
    function mostrarError(campo, mensaje) {

        // Comprobar que no exista ya un mensaje de error

        // Crear elemento del DOM

        // Añadir las clases correspondientes

        // Insertar debajo del campo

    }

    //ELIMINAR MENSAJES DE ERROR
    function eliminarError(campo) {

        // Comprobar si existe un mensaje de error

        // Eliminarlo

    }

    //INPUT DEL EMAIL
    email.addEventListener('input', () => {
        const resultado = regex.test(email.value.trim());
        if (resultado) {
            cuerpo.email = true;
        } else {
            cuerpo.email = false;
        }
        comprobarFormulario();

    })

    //INPUT DEL ASUNTO
    asunto.addEventListener('input', () => {
        if (asunto.value.trim().length !== 0) {
            cuerpo.asunto = true;
        } else {
            cuerpo.asunto = false;
        }
        comprobarFormulario();

    });

    //INPUT DEL MENSAJE
    mensaje.addEventListener('input', () => {
        if (mensaje.value.trim().length !== 0) {
            cuerpo.mensaje = true;
        } else {
            cuerpo.mensaje = false;
        }
        comprobarFormulario();

    });

    //RESET
    formulario.addEventListener('reset', () => {

        // Reiniciar objeto cuerpo

        // Eliminar mensajes de error

        // Deshabilitar botón Enviar

    });

    //SUBMIT
    formulario.addEventListener('submit', () => {

        // Evitar envío tradicional

        // Ocultar formulario

        // Mostrar spinner

        // Simular envío con setTimeout()

        // Mostrar alerta de éxito

        // Reiniciar formulario

        // Ocultar spinner

    });
}

enviarEmai()