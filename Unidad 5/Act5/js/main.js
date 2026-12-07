//Importamos lo que vamos a necesitar
import Notificaciones from "./notificaciones.js";
import { verificar } from "./validarFormulario.js";
import Citas from "./citas.js";

//Cogemos el formulario
const formulario = document.querySelector("#formulario-cita");

const citas = new Citas()

//Le añadimos el evento de escuchar cuando lo envien
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    //Cogemos los valores y los guardamos
    const cita = {
        paciente: document.querySelector("#paciente").value,
        propietario: document.querySelector("#propietario").value,
        email: document.querySelector("#email").value,
        fecha: document.querySelector("#fecha").value,
        hora: document.querySelector("#hora").value,
        sintomas: document.querySelector("#sintomas").value
    };

    //Lo verificamos
    if (!verificar(cita)) {

        //Sacamos el error si hay
        const notificacion = new Notificaciones({
            texto: "Todos los campos son obligatorios",
            tipo: "error"
        });

        //Lo mostramos
        notificacion.mostrar();

    } else {
        if (citas.editando) {
            citas.citas[citas.idEditar] = cita;
            citas.editando = false;
            citas.idEditar = null;
        } else {
            citas.añadir(cita);
        }

        citas.mostrar();
        formulario.reset();
    }
});
