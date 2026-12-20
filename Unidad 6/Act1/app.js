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


const boton = document.querySelector('input');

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

        const resultado = document.querySelector("#resultado");

        resultado.innerHTML = "";

        const spinner = document.createElement("div");
        spinner.classList.add("sk-chase");

        for (let i = 0; i < 6; i++) {
            const punto = document.createElement("div");
            punto.classList.add("sk-chase-dot");
            spinner.appendChild(punto);
        }

        resultado.appendChild(spinner);
        
        fetch(urlConsulta)
            .then(respuesta => {
                if (!respuesta.ok) {
                    throw new Error(`Error HTTP: ${respuesta.status}`);
                }
                return respuesta.json();
            })
            .then(datos => {
                const formatoMoneda = new Intl.NumberFormat("es-ES", {
                    style: "currency",
                    currency: desplegable.value
                });

                const resultado = document.querySelector("#resultado")
                resultado.innerHTML = ""

                //El precio es:
                const titulo = document.createElement("h2")
                titulo.textContent = "El precio es: "

                const precio = document.createElement("strong");
                precio.textContent = formatoMoneda.format(datos[0].current_price);

                titulo.appendChild(precio)

                //Precio mas alto del dia
                const textoMasAlto = document.createElement("p")
                textoMasAlto.textContent = "Precio mas alto del dia: "

                const precioMasAlto = document.createElement("strong");
                precioMasAlto.textContent = formatoMoneda.format(datos[0].high_24h);

                textoMasAlto.appendChild(precioMasAlto)


                //Precio mas bajo 
                const textoMasBajo = document.createElement("p")
                textoMasBajo.textContent = "Precio mas bajo del dia: "

                const precioMasBajo = document.createElement("strong");
                precioMasBajo.textContent = formatoMoneda.format(datos[0].low_24h);

                textoMasBajo.appendChild(precioMasBajo)


                //Variacion ultimas 24 horas
                const textoVariacion = document.createElement("p")
                textoVariacion.textContent = "Variacion ultimas 24 horas: "

                const precioVariacion = document.createElement("strong");
                precioVariacion.textContent = formatoMoneda.format(datos[0].price_change_percentage_24h);

                textoVariacion.appendChild(precioVariacion)

                //Ultima actualizacion

                const textoUltimaActualizacion = document.createElement("p")
                textoUltimaActualizacion.textContent = "Ultima actualizacion: "

                const precioUltimaActualizacion = document.createElement("strong");
                precioUltimaActualizacion.textContent = datos[0].last_updated;
                textoUltimaActualizacion.appendChild(precioUltimaActualizacion)


                resultado.appendChild(titulo)
                resultado.appendChild(textoMasAlto)
                resultado.appendChild(textoMasBajo)
                resultado.appendChild(textoVariacion)
                resultado.appendChild(textoUltimaActualizacion)

            })
            .catch(error => {
                console.log(`Error al consultar la criptomoneda: ${error}`);
                mostrarError("No se han podido obtener los datos");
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