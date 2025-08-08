document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const nombreInput = document.getElementById('nombreCompleto');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const interesesCheckboxes = document.querySelectorAll('input[name="intereses"]');
    const horarioRadios = document.querySelectorAll('input[name="horario"]');
    const fechaInput = document.getElementById('fecha');
    const horaInput = document.getElementById('hora');
    const terminosInput = document.getElementById('terminos');
    const mensajeExito = document.getElementById('mensajeExito');

    // Event listeners para validación en tiempo real
    nombreInput.addEventListener('input', () => validarCampo(nombreInput, validarNombre));
    emailInput.addEventListener('input', () => validarCampo(emailInput, validarEmail));
    phoneInput.addEventListener('input', () => validarCampo(phoneInput, validarTelefono));
    
    // Para checkboxes y radios
    interesesCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', validarInteresesGrupo);
    });
    
    horarioRadios.forEach(radio => {
        radio.addEventListener('change', validarHorarioGrupo);
    });

    fechaInput.addEventListener('change', () => validarCampo(fechaInput, validarFecha));
    horaInput.addEventListener('change', () => validarCampo(horaInput, validarHora));
    terminosInput.addEventListener('change', () => validarTerminos(terminosInput));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Validar todos los campos
        const esNombreValido = validarCampo(nombreInput, validarNombre);
        const esEmailValido = validarCampo(emailInput, validarEmail);
        const esPhoneValido = validarCampo(phoneInput, validarTelefono);
        const esInteresesValido = validarInteresesGrupo();
        const esHorarioValido = validarHorarioGrupo();
        const esFechaValido = validarCampo(fechaInput, validarFecha);
        const esHoraValido = validarCampo(horaInput, validarHora);
        const sonTerminosValidos = validarTerminos(terminosInput);

        if (!esNombreValido || !esEmailValido || !esPhoneValido || !esInteresesValido || 
            !esHorarioValido || !esFechaValido || !esHoraValido || !sonTerminosValidos) {
            return;
        }

    const datosEvento = {
        name: nombreInput.value.trim(), // trim elimina espacios al inicio y al final
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        horario: horaInput.value,
        fecha: fechaInput.value,
        hora: horaInput.value,
    }
    try {
    console.log('Datos del evento:', datosEvento);
    const response = await fetch ('https://reqres.in/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1'
        },
        body: JSON.stringify(datosEvento)
    });

    if (!response.ok) {
        throw new Error('Error al enviar los datos del evento');
    }

    const data = await response.json();
    console.log('Evento registrado exitosamente:', data);
    // Mostrar mensaje de èxito en la UI
    mensajeExito.textContent = 'Evento registrado exitosamente con ID' + data.id;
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
    })

    });