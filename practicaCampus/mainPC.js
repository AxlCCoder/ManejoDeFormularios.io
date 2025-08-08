// Implementar las validaciones

// Crear constantes para seleccionar elementos del DOM
document.addEventListener('DOMContentLoaded', () => {

const form = document.getElementById('registroForm');   
const nombreInput = document.getElementById('nombreCompleto');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const interesesCheckboxInput = document.getElementById('intereses');
const horarioInput = document.getElementById('horario');
const fechaInput = document.getElementById('fecha');
const horaInput = document.getElementById('hora');
const estadoSelect = document.getElementById('estado');
const terminosInput = document.getElementById('terminos');
const mensajeExito = document.getElementById('mensajeExito');

//Añadir event listeners para validacion en tiempo real

nombreInput.addEventListener('input', () => validarCampo(nombreInput, validarNombre))
emailInput.addEventListener ('input', () => validarCampo(emailInput, validarEmail))
phoneInput.addEventListener('input', () => validarCampo(phoneInput, validarTelefono))
interesesCheckboxInput.addEventListener('change', () => validarCampo(interesesCheckboxInput, validarIntereses));
horarioInput.addEventListener('change', () => validarCampo(horarioInput, validarHorario));
fechaInput.addEventListener('change', () => validarCampo(fechaInput, validarFecha));
horaInput.addEventListener('change', () => validarCampo(horaInput, validarHora));
estadoSelect.addEventListener('change', () => validarCampo(estadoSelect, validarEstado))
terminosInput.addEventListener('change', () => validarCampo(terminosInput, validarTermino));

form.addEventListener('submit', async (event) => {
    event.preventDefault(); // prevenir que por defecto, el formulario recargue la pagina


// manejar el envio del formularios
// validar todos los campos una ultima vez antes de enviar
const esNombreValido = validarCampo(nombreInput, validarNombre);
const esEmailValido = validarCampo(emailInput, validarEmail)
const esPhoneValido = validarCampo(phoneInput, validarTelefono);
const esInteresesValido = validarCampo(interesesCheckboxInput, validarIntereses);
const esHorarioValido = validarCampo(horarioInput, validarHorario);
const esFechaValido = validarCampo(fechaInput, validarFecha);
const esHoraValido = validarCampo(horaInput, validarHora);
const esEstadoValido = validarCampo(estadoSelect, validarEstado);
const sonTerminosValidos = validarCampo(terminosInput, validarTerminos);
// si alguna validacion falla, detenemos el envio del formularios
if (!esNombreValido || !esEmailValido || !esPhoneValido || !esInteresesValido || !esHorarioValido || !esFechaValido || !esHoraValido || !esEstadoValido || !sonTerminosValidos) {
    console.log('Formulario no valido. Por favor, corrige los errores');
    return;
    }
// Si todas las validaciones son correctas, creamos el objeto de datos, previo a su envio

    const datosUsuario = {
        name: nombreInput.value.trim(), // trim elimina espacios al inicio y al final
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        horario: horarioInput.value,
        fecha: fechaInput.value,
        hora: horaInput.value,
        estado: estadoSelect.value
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
        mensajeExito.textContent = 'No se pudo completar el registro.Por favor, intentelo mas tarde.';
        mensajeExito.style.color = 'red';
        mensajeExito.style.display = 'block';
    }
    });

});
