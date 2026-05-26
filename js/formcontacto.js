window.onload = () => {

    const formulario = document.getElementById('formularioContacto');
    const inputNombre = document.getElementById('nombre');
    const inputCorreo = document.getElementById('correo');
    const inputMensaje = document.getElementById('mensaje');
    const btnRegistrar = document.querySelector('.boton-enviar');
    const mensajeExito = document.getElementById('mensaje-exito');


    const miStorage = window.localStorage;
    let listadoUsuarios = JSON.parse(miStorage.getItem("listadoUsuarios")) || [];

  
    inputNombre.addEventListener('input', validarNombre);
    inputCorreo.addEventListener('input', validarCorreo);
    inputMensaje.addEventListener('input', validarMensaje);


    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        

        const esNombreValido = validarNombre();
        const esCorreoValido = validarCorreo();
        const esMensajeValido = validarMensaje();


        if (esNombreValido && esCorreoValido && esMensajeValido) {
            const nuevoRegistro = {
                nombre: inputNombre.value,
                correo: inputCorreo.value,
                mensaje: inputMensaje.value
            };

            console.log("Registraste");
            console.log(listadoUsuarios);

            if (listadoUsuarios == null) {
                listadoUsuarios = [nuevoRegistro];
                miStorage.setItem("listadoUsuarios", JSON.stringify(listadoUsuarios));
            } else {
                listadoUsuarios.push(nuevoRegistro);
                miStorage.setItem("listadoUsuarios", JSON.stringify(listadoUsuarios));
            }


            mensajeExito.style.display = 'block';
            setTimeout(() => {
                mensajeExito.style.display = 'none';
            }, 3000);

            // Limpiar formulario
            formulario.reset();
            limpiarErrores();
        }
    });


    function validarNombre() {
        const nombre = inputNombre.value.trim();
        const errorNombre = document.getElementById('error-nombre');

        if (nombre === '') {
            errorNombre.textContent = 'El nombre es obligatorio';
            return false;
        }

        if (nombre.length < 2) {
            errorNombre.textContent = 'El nombre debe tener al menos 2 caracteres';
            return false;
        }


        if (!/^[a-zA-Z\s\áéíóúÁÉÍÓÚñÑ]+$/.test(nombre)) {
            errorNombre.textContent = 'El nombre solo puede contener letras y espacios';
            return false;
        }

        errorNombre.textContent = '';
        return true;
    }


    function validarCorreo() {
        const correo = inputCorreo.value.trim();
        const errorCorreo = document.getElementById('error-correo');
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (correo === '') {
            errorCorreo.textContent = 'El correo es obligatorio';
            return false;
        }

        if (!regexCorreo.test(correo)) {
            errorCorreo.textContent = 'Por favor ingresa un correo válido';
            return false;
        }

        // Prevención de XSS
        if (correo.includes('<') || correo.includes('>') || correo.includes('"')) {
            errorCorreo.textContent = 'El correo contiene caracteres no permitidos';
            return false;
        }

        errorCorreo.textContent = '';
        return true;
    }


    function validarMensaje() {
        const mensaje = inputMensaje.value.trim();
        const errorMensaje = document.getElementById('error-mensaje');

        if (mensaje === '') {
            errorMensaje.textContent = 'El mensaje es obligatorio';
            return false;
        }

        if (mensaje.length < 10) {
            errorMensaje.textContent = `El mensaje debe tener al menos 10 caracteres (tienes ${mensaje.length})`;
            return false;
        }


        if (mensaje.includes('<script>') || mensaje.includes('</script>')) {
            errorMensaje.textContent = 'El mensaje contiene contenido no permitido';
            return false;
        }

        errorMensaje.textContent = '';
        return true;
    }


    function limpiarErrores() {
        document.getElementById('error-nombre').textContent = '';
        document.getElementById('error-correo').textContent = '';
        document.getElementById('error-mensaje').textContent = '';
    }
};
