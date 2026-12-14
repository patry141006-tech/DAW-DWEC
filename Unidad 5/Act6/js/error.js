//Cogemos el div en el cual queremos meter el error
const divGeneral = document.querySelector("#contenido")

export function mostrarError(mensaje) {
    //Creamos el div para el error
    let error = document.createElement("div");
    error.classList.add("error")
    error.textContent = mensaje;
    divGeneral.appendChild(error);
    //Cuando pasen 5 segundos se borra
    setTimeout(function () {
        error.remove();
    }, 5000)
}