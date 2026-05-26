// Arreglo de objetos con materiales
const materiales = [
    {
        id: 1,
        nombre: "Tubo PVC",
        precio: 5000,
        imagen: "imagenes/tubo-pvc.jpg"
    },
    {
        id: 2,
        nombre: "Llave de paso",
        precio: 3500,
        imagen: "imagenes/llave-de-paso.jpg"
    },
    {
        id: 3,
        nombre: "Flexible",
        precio: 2500,
        imagen: "imagenes/flexible.jpg"
    },
    {
        id: 4,
        nombre: "Codo PVC",
        precio: 1500,
        imagen: "imagenes/codo-pvc.jpg"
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
    <img src="${material.imagen}" alt="${material.nombre}">
    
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
            document.querySelector(".carrito").focus();

        });

    });

}


// FUNCION PARA MOSTRAR CARRITO
function mostrarCarrito(){

    listaCarrito.innerHTML = "";

    let sumaTotal = 0;

    carrito.forEach((material, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${material.nombre} - $${material.precio}
            <button class="eliminar-btn" data-index="${index}">
                Eliminar
            </button>
        `;

        listaCarrito.appendChild(li);

        sumaTotal += material.precio;

    });

    total.textContent = sumaTotal;


    // BOTONES ELIMINAR
    const botonesEliminar = document.querySelectorAll(".eliminar-btn");

    botonesEliminar.forEach(boton => {

        boton.addEventListener("click", () => {

            const indice = boton.dataset.index;

            carrito.splice(indice, 1);

            mostrarCarrito();

        });

    });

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