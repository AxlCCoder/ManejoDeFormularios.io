// Implementar las validaciones

// Crear constantes para seleccionar elementos del DOM
document.addEventListener('DOMContentLoaded', () => {

const form = document.getElementById('registroForm');   
const nombreInput = document.getElementById('nombreCompleto');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const paisSelect = document.getElementById('pais');
const terminosInput = document.getElementById('terminos');
const mensajeExito = document.getElementById('mensajeExito');

//Añadir event listeners para validacion en timspo real
// 
nombreInput.addEventListener('input', () => validarCampo(nombreInput, validarNombre))
emailInput.addEventListener ('input', () => validarCampo(emailInput, validarEmail))
passwordInput.addEventListener('input', () => validarCampo(passwordInput, validarPassword))
paisSelect.addEventListener('change', () => validarCampo(paisSelect, validarPais))
terminosInput.addEventListener('change', () => validarTerminos(terminosInput))

// manejar el envio del formularios
form.addEventListener('submit', async (event) => {
    event.preventDefault();
// validar todos los campos una ultima vez antes de enviar
const esNombreValido = validarCampo(nombreInput, validarNombre);
const esEmailValido = validarCampo(emailInput, validarEmail)
const esPasswordValido = validarCampo(passwordInput, validarPassword);
const esPaisValido = validarCampo(paisSelect, validarPais);
const sonTerminosValidos = validarTerminos(terminosInput);

// si alguna validacion falla, detenemos el envio del formularios
if (!esNombreValido || !esEmailValido || !esPasswordValido || !esPaisValido || !sonTerminosValidos) {
    console.log('Formulario no valido. Por favor, corrige los errores');
    return;
    
    }
// Si todas las validaciones son correctas, creamos el objeto de datos, previo a su envio

    const datosUsuario = {
        name: nombreInput.value.trim(), // trim elimina espacios al inicio y al final
        email: emailInput.value.trim(),
        password: passwordInput.value.trim(),
        pais: paisSelect.value,
    }
    try {
    console.log('Datos del usuarios:', datosUsuario);

    const response = await fetch ('https://reqres.in/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1'
        },
        body: JSON.stringify(datosUsuario)
    });

    if (!response.ok) {
        throw new Error('Error al enviar los datos del usuario');
    }

    const data = await response.json();
    console.log('Usuario registrado exitosamente:', data);
    // Mostrar mensaje de èxito en la UI
    mensajeExito.textContent = 'Usuario registrado exitosamente con ID' + data.id;
    mensajeExito.style.display = 'block';

    // Limpiamos el formulario y las clases de validacion
    form.reset();
    document.querySelectorAll('.form-group, .form-group select').forEach(input => {
        input.classList.remove('succes', 'error');
    })
    } catch (error) {
        console.error('Error al enviar el formulario:', error);
        // Mostrar mensaje de error en la UI
        mensajeExito.textContent = 'No se pudo completar el registro.Por favor, intentelo mas tarde.';
        mensaje.style.color = 'red';
        mensajeExito.style.display = 'block';
    }
    })

})
