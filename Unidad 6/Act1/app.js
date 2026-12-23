// Seleccionamos los desplegables del html
const desplegable = document.querySelector("#moneda")
const desplegableCripto = document.querySelector("#criptomonedas")

// Creamos las opciones de monedas
const opcion1 = document.createElement("option");
opcion1.textContent = "Euro"
opcion1.value = "EUR"

const opcion2 = document.createElement("option");
opcion2.textContent = "Yen"
opcion2.value = "JPY"

const opcion3 = document.createElement("option");
opcion3.textContent = "Libra"
opcion3.value = "GBP"

// Añadimos las monedas al desplegable
desplegable.appendChild(opcion1)
desplegable.appendChild(opcion2)
desplegable.appendChild(opcion3)

// URL para obtener las 10 criptomonedas principales
const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1"

// Consultamos la API
fetch(url)
    .then(respuesta => respuesta.json())
    .then(datos => {

        // Recorremos las criptomonedas recibidas
        datos.forEach(element => {
            let cripto = document.createElement("option")
            cripto.textContent = element.name
            cripto.value = element.id

            // Añadimos cada criptomoneda al desplegable
            desplegableCripto.appendChild(cripto)
        });

    }).catch(error => {
        // Mostramos el error si falla la consulta
        console.log(`Error: ${error}`)
    })


// Seleccionamos el botón
const boton = document.querySelector('input');

// Ejecutamos el código al pulsar el botón
boton.addEventListener("click", (event) => {
    event.preventDefault();

    // Comprobamos si los dos campos están vacíos
    if (desplegable.value === "" && desplegableCripto.value === "") {
        mostrarError("Los dos campos estan vacíos");

    // Comprobamos si falta la criptomoneda
    } else if (desplegableCripto.value === "") {
        mostrarError("El valor de Criptomoneda esta vacío");

    // Comprobamos si falta la moneda
    } else if (desplegable.value === "") {
        mostrarError("El valor de Moneda esta vacío");

    } else {

        // Creamos la URL con los datos seleccionados
        const urlConsulta = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${desplegable.value.toLowerCase()}&ids=${desplegableCripto.value}`;

        // Seleccionamos el apartado donde mostraremos el resultado
        const resultado = document.querySelector("#resultado");


        resultado.innerHTML = "";

        // Creamos el indicador de carga
        const spinner = document.createElement("div");
        spinner.classList.add("sk-chase");

        // Añadimos los puntos del indicador de carga
        for (let i = 0; i < 6; i++) {
            const punto = document.createElement("div");
            punto.classList.add("sk-chase-dot");
            spinner.appendChild(punto);
        }

        // Mostramos el indicador de carga
        resultado.appendChild(spinner);

        // Consultamos el precio de la criptomoneda
        fetch(urlConsulta)
            .then(respuesta => {

                // Comprobamos si la respuesta es correcta
                if (!respuesta.ok) {
                    throw new Error(`Error HTTP: ${respuesta.status}`);
                }
                return respuesta.json();
            })
            .then(datos => {
                // Creamos el formato para mostrar los precios
                const formatoMoneda = new Intl.NumberFormat("es-ES", {
                    style: "currency",
                    currency: desplegable.value
                });

                // Limpiamos el apartado de resultados
                const resultado = document.querySelector("#resultado")
                resultado.innerHTML = ""

                // Mostramos el precio actual
                const titulo = document.createElement("h2")
                titulo.textContent = "El precio es: "

                const precio = document.createElement("strong");
                precio.textContent = formatoMoneda.format(datos[0].current_price);

                titulo.appendChild(precio)

                // Mostramos el precio más alto del día
                const textoMasAlto = document.createElement("p")
                textoMasAlto.textContent = "Precio mas alto del dia: "

                const precioMasAlto = document.createElement("strong");
                precioMasAlto.textContent = formatoMoneda.format(datos[0].high_24h);

                textoMasAlto.appendChild(precioMasAlto)


                // Mostramos el precio más bajo del día
                const textoMasBajo = document.createElement("p")
                textoMasBajo.textContent = "Precio mas bajo del dia: "

                const precioMasBajo = document.createElement("strong");
                precioMasBajo.textContent = formatoMoneda.format(datos[0].low_24h);

                textoMasBajo.appendChild(precioMasBajo)


                // Mostramos la variación de las últimas 24 horas
                const textoVariacion = document.createElement("p")
                textoVariacion.textContent = "Variacion ultimas 24 horas: "

                const precioVariacion = document.createElement("strong");
                precioVariacion.textContent = datos[0].price_change_percentage_24h.toFixed(2) + "%";
                textoVariacion.appendChild(precioVariacion)

                // Mostramos la fecha de la última actualización
                const textoUltimaActualizacion = document.createElement("p")
                textoUltimaActualizacion.textContent = "Ultima actualizacion: "

                const precioUltimaActualizacion = document.createElement("strong");
                precioUltimaActualizacion.textContent = new Date(datos[0].last_updated).toLocaleString("es-ES");
                textoUltimaActualizacion.appendChild(precioUltimaActualizacion)

                // Añadimos todos los resultados a la página
                resultado.appendChild(titulo)
                resultado.appendChild(textoMasAlto)
                resultado.appendChild(textoMasBajo)
                resultado.appendChild(textoVariacion)
                resultado.appendChild(textoUltimaActualizacion)

            })
            .catch(error => {
                // Mostramos un mensaje si falla la consulta
                console.log(`Error al consultar la criptomoneda: ${error}`);
                mostrarError("No se han podido obtener los datos");
            })
    }

});

// Variable para controlar el tiempo del mensaje de error
let temporizadorError;

// Función para mostrar los mensajes de error
function mostrarError(mensaje) {
    const final = document.querySelector("#resultado");

    // Mostramos el mensaje de error
    final.textContent = mensaje;
    final.classList.add("error");

    // Cancelamos el temporizador anterior
    clearTimeout(temporizadorError);

    // Quitamos el mensaje después de 2 segundos
    temporizadorError = setTimeout(() => {
        final.textContent = "";
        final.classList.remove("error");
    }, 2000);
}