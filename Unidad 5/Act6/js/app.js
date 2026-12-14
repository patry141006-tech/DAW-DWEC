//Import para los errores
import { mostrarError } from "./error.js";

//Cogemos el formulario
const formulario = document.querySelector("#formulario");
//Creamos array de tareas
const tareas = []
//Cogemos si hay un json guardado
const tareasGuardadas = JSON.parse(localStorage.getItem("tareas"))
//Si es distinto de nulo se guarda
if (tareasGuardadas !== null) {
    tareas.push(...tareasGuardadas)
}
//Se muestran las tareas actuales
tareas.forEach(e => mostrarTareas(e))

//Le metemos el evento para añadirle un listener
formulario.addEventListener("submit", function (event) {

    //Para que no se envie al recargar
    event.preventDefault()
    //Cogemos la tarea que haya puesto el usuario
    let tarea = document.querySelector("#tarea").value
    if (tarea.trim().length <= 0) {
        //LLamar a error y pasarle (NO HAS PUESTO NINGUNA TAREA)
        mostrarError("NO HAS PUESTO NINGUNA TAREA")
        return
    }
    if (tarea.trim().length > 30) {
        //LLamar a error y pasarle (LA TAREA ES DEMASIADO LARGA)
        mostrarError("LA TAREA ES DEMASIADO LARGA")
        return
    }
    //Pasamos a mayusculas para comprarlas
    tarea = tarea.toUpperCase();
    if (tareas.includes(tarea)) {
        //LLamar a error y pasarle ("tarea" YA EXISTE)
        mostrarError(`"${tarea}" YA EXISTE`)
        return
    }

    //Metemos la tarea
    tareas.push(tarea);
    //Guardamos el array en el navegador
    localStorage.setItem("tareas", JSON.stringify(tareas))
    //Limpiamos el input 
    document.querySelector("#tarea").value = "";
    //Mostramos la tarea
    mostrarTareas(tarea)

});

function mostrarTareas(tarea) {
    //Cogemos la lista de tarea que hay en el html
    const listaTareas = document.querySelector("#lista-tareas");

    //creamos el div para la tarea
    let anadirTarea = document.createElement("div")
    //Ponemos el texto
    anadirTarea.textContent = tarea
    //Creamos la x para borrar la tarea
    let x = document.createElement("div")
    x.textContent = "x"
    x.classList.add("borrar-tarea")
    //Le ponemos un evento para borrarla
    x.addEventListener("click", function (event) {
        x.parentElement.remove()
        let posicion = tareas.indexOf(tarea)
        tareas.splice(posicion, 1)
        //Guardamos despues de borrar
        localStorage.setItem("tareas", JSON.stringify(tareas))
    })
    anadirTarea.append(x)
    //Lo añadimos al html
    listaTareas.appendChild(anadirTarea)
}



