// Arreglo de objetos con materiales
const materiales = [
    {
        id: 1,
        nombre: "Tubo PVC",
        precio: 5000
    },
    {
        id: 2,
        nombre: "Llave de paso",
        precio: 3500
    },
    {
        id: 3,
        nombre: "Flexible",
        precio: 2500
    },
    {
        id: 4,
        nombre: "Codo PVC",
        precio: 1500
    }
];

// Carrito
let carrito = [];

// Contenedores
const contenedor = document.getElementById("contenedor-materiales");
const buscador = document.getElementById("buscador");
const listaCarrito = document.getElementById("lista-carrito");
const total = document.getElementById("total");


// FUNCION PARA MOSTRAR MATERIALES
function mostrarMateriales(lista){

    contenedor.innerHTML = "";

    lista.forEach(material => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${material.nombre}</h3>
            <p>Precio: $${material.precio}</p>
            <button data-id="${material.id}">
                Agregar
            </button>
        `;

        contenedor.appendChild(card);

    });

    agregarEventosBotones();
}


// FUNCION PARA BOTONES
function agregarEventosBotones(){

    const botones = document.querySelectorAll(".card button");

    botones.forEach(boton => {

        boton.addEventListener("click", () => {

            const id = parseInt(boton.dataset.id);

            const materialSeleccionado = materiales.find(
                material => material.id === id
            );

            carrito.push(materialSeleccionado);

            mostrarCarrito();

        });

    });

}


// FUNCION PARA MOSTRAR CARRITO
function mostrarCarrito(){

    listaCarrito.innerHTML = "";

    let sumaTotal = 0;

    carrito.forEach(material => {

        const li = document.createElement("li");

        li.textContent = `${material.nombre} - $${material.precio}`;

        listaCarrito.appendChild(li);

        sumaTotal += material.precio;

    });

    total.textContent = sumaTotal;

}


// FILTRO BUSCADOR
buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = materiales.filter(material =>
        material.nombre.toLowerCase().includes(texto)
    );

    mostrarMateriales(filtrados);

});


// INICIAR
mostrarMateriales(materiales);