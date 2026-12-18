const desplegable = document.querySelector("#moneda")
const desplegableCripto = document.querySelector("#criptomonedas")

const opcion1 = document.createElement("option");
opcion1.textContent = "Euro"
opcion1.value = "EUR"

const opcion2 = document.createElement("option");
opcion2.textContent = "Yen"
opcion2.value = "JPY"

const opcion3 = document.createElement("option");
opcion3.textContent = "Libra"
opcion3.value = "GBP"

desplegable.appendChild(opcion1)
desplegable.appendChild(opcion2)
desplegable.appendChild(opcion3)

const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1"

fetch(url)
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.forEach(element => {
            let cripto = document.createElement("option")
            cripto.textContent = element.name
            cripto.value = element.id
            desplegableCripto.appendChild(cripto)
        });

    }).catch(error => {
        console.log(`Error: ${error}`)
    })


const boton = document.querySelector('input[type="submit"]');

boton.addEventListener("click", (event) => {
    event.preventDefault();
    if (desplegable.value === "" && desplegableCripto.value === "") {
        mostrarError("Los dos campos estan vacíos");
    } else if (desplegableCripto.value === "") {
        mostrarError("El valor de Criptomoneda esta vacío");
    } else if (desplegable.value === "") {
        mostrarError("El valor de Moneda esta vacío");
    } else {
        const urlConsulta = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${desplegable.value.toLowerCase()}&ids=${desplegableCripto.value}`;

        fetch(urlConsulta)
            .then(respuesta => respuesta.json())
            .then(datos => {

            })
    }

});

let temporizadorError;

function mostrarError(mensaje) {
    const final = document.querySelector("#resultado");

    // Mostrar el mensaje
    final.textContent = mensaje;
    final.classList.add("error");

    // Cancelar el temporizador anterior, si existe
    clearTimeout(temporizadorError);

    // Quitar el mensaje y la clase después de 2 segundos
    temporizadorError = setTimeout(() => {
        final.textContent = "";
        final.classList.remove("error");
    }, 2000);
}