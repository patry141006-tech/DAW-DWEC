export default class Notificaciones {
    constructor({ texto, tipo }) {
        this.texto = texto;
        this.tipo = tipo;
    }

    mostrar() {
        const alerta = document.createElement("DIV");
        alerta.textContent = this.texto;
        alerta.classList.add(
            "text-center",
            "w-full",
            "p-3",
            "text-white",
            "my-5",
            "alert",
            "uppercase",
            "font-bold",
            "text-sm"
        );

        if (this.tipo === "error") {
            alerta.classList.add("bg-red-500");
        } else {
            alerta.classList.add("bg-green-500");
        }

        const formulario = document.querySelector("#formulario-cita");
        formulario.parentElement.insertBefore(alerta, formulario);
        setTimeout(() => {
            alerta.remove();
        }, 6000);
    }
}
