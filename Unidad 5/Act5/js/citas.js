//Hacemos un export default para que se exporte
export default class Citas {
    constructor() {
        this.citas = [];
        this.editando = false;
        this.idEditar = null;
    }

    añadir(cita) {
        this.citas.push(cita)
    }

   
mostrar() {

    const contenedor = document.querySelector("#citas");

    contenedor.innerHTML = "";

    this.citas.forEach((cita, index) => {

        // DIV contenedor de cada cita
        const div = document.createElement("DIV");

        div.classList.add(
            "mx-5",
            "my-10",
            "bg-white",
            "shadow-md",
            "px-5",
            "py-10",
            "rounded-xl",
            "p-3"
        );

        // PACIENTE
        const paciente = document.createElement("P");
        paciente.textContent = `Paciente: ${cita.paciente}`;
        paciente.classList.add(
            "font-bold",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // PROPIETARIO
        const propietario = document.createElement("P");
        propietario.textContent = `Propietario: ${cita.propietario}`;
        propietario.classList.add(
            "font-normal",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // EMAIL
        const email = document.createElement("P");
        email.textContent = `E-mail: ${cita.email}`;
        email.classList.add(
            "font-normal",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // FECHA
        const fecha = document.createElement("P");
        fecha.textContent = `Fecha: ${cita.fecha}`;
        fecha.classList.add(
            "font-normal",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // HORA
        const hora = document.createElement("P");
        hora.textContent = `Hora: ${cita.hora}`;
        hora.classList.add(
            "font-normal",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // SINTOMAS
        const sintomas = document.createElement("P");
        sintomas.textContent = `Síntomas: ${cita.sintomas}`;
        sintomas.classList.add(
            "font-normal",
            "mb-3",
            "text-gray-700",
            "normal-case"
        );

        // CONTENEDOR DE BOTONES
        const contenedorBotones = document.createElement("DIV");

        contenedorBotones.classList.add(
            "flex",
            "justify-between",
            "mt-10"
        );

        // BOTON EDITAR
        const botonEditar = document.createElement("BUTTON");

        botonEditar.innerHTML = `
            Editar
            <svg xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-5 h-5">
                <path stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875
                    1.875 0 1 1 2.652 2.652L10.582
                    16.07a4.5 4.5 0 0 1-1.897
                    1.13L6 18l.8-2.685a4.5 4.5
                    0 0 1 1.13-1.897l8.932-8.931Z" />
            </svg>
        `;

        botonEditar.classList.add(
            "btn-editar",
            "py-2",
            "px-10",
            "bg-indigo-600",
            "hover:bg-indigo-700",
            "text-white",
            "font-bold",
            "uppercase",
            "rounded-lg",
            "flex",
            "items-center",
            "gap-2"
        );

        // EVENTO EDITAR
        botonEditar.addEventListener("click", () => {

            const citaSeleccionada = this.citas[index];

            document.querySelector("#paciente").value = citaSeleccionada.paciente;
            document.querySelector("#propietario").value = citaSeleccionada.propietario;
            document.querySelector("#email").value = citaSeleccionada.email;
            document.querySelector("#fecha").value = citaSeleccionada.fecha;
            document.querySelector("#hora").value = citaSeleccionada.hora;
            document.querySelector("#sintomas").value = citaSeleccionada.sintomas;

            this.editando = true;
            this.idEditar = index;

        });

        // BOTON ELIMINAR
        const botonEliminar = document.createElement("BUTTON");

        botonEliminar.innerHTML = `
            Eliminar
            <svg xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-5 h-5">
                <path stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18 18 6M6 6l12 12" />
            </svg>
        `;

        botonEliminar.classList.add(
            "py-2",
            "px-10",
            "bg-red-600",
            "hover:bg-red-700",
            "text-white",
            "font-bold",
            "uppercase",
            "rounded-lg",
            "flex",
            "items-center",
            "gap-2"
        );

        // EVENTO ELIMINAR
        botonEliminar.addEventListener("click", () => {

            this.citas.splice(index, 1);

            this.mostrar();

        });

        // AÑADIR BOTONES A SU CONTENEDOR
        contenedorBotones.appendChild(botonEditar);
        contenedorBotones.appendChild(botonEliminar);

        // AÑADIR ELEMENTOS A LA CITA
        div.appendChild(paciente);
        div.appendChild(propietario);
        div.appendChild(email);
        div.appendChild(fecha);
        div.appendChild(hora);
        div.appendChild(sintomas);
        div.appendChild(contenedorBotones);

        // AÑADIR CITA A LA PANTALLA
        contenedor.appendChild(div);

    });

}

}
