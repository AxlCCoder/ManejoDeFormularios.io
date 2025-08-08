// Función que valida los inputs del formulario

function validarCampo(input, funcionValidacion) {
    const errorSpan = input.nextElementSibling; //retorna el siguiente elemento hermano del input, que es el span de error
    const { valido, mensaje } = funcionValidacion(input.value)
    if (valido) {
        input.classList.remove('error');
        input.classList.add('success');
        errorSpan.textContent = ''; // Limpia el mensaje de error
    } else {
        input.classList.remove('success');
        input.classList.add('error');
        errorSpan.textContent = mensaje; // Muestra el mensaje de error
    }
    return valido; // Retorna true si el campo es válido, false si no lo es
}


function validarNombre(nombre) {
    const regex = /^[a-zA-Z\s]+$/; // Permite letras y espacios
        if (nombre.length === 0) {
            return { valido: false, mensaje: 'El nombre es obligatorio' };
        } else 
        if (nombre.length < 3) {
            return { valido: false, mensaje: 'El nombre debe tener al menos 3 caracteres' };
        } else 
        if (!regex.test(nombre)) {
            return { valido: false, mensaje: 'El nombre solo debe contener letras y espacios' };
        } else {
            return { valido: true };
        }
    }

function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return valor.length === 0
    ? { valido: false, mensaje: 'El email es obligatorio.' }
    : !regex.test(valor)
    ? { valido: false, mensaje: 'El formato del email no es válido.' }
    : { valido: true };
}

function validarTelefono(valor) {
    const regex = /^\d{10}$/; // Validar un número de teléfono de 10 dígitos
    return valor.length === 0
    ? {valido: false, mensaje: 'El numero de telefono es obligatorio'}
    : !regex.test(valor)
    ? {valido: false, mensaje: 'El número de teléfono debe tener 10 dígitos numéricos'}
    : {valido: true};
}

function validarInteresesGrupo() {
    const interesesCheckboxes = document.querySelectorAll('input[name="intereses"]');
    const errorSpan = document.querySelector('.form-group-inline .error-text-inline');
    const alMenosUnoSeleccionado = [...interesesCheckboxes].some(checkbox => checkbox.checked);
    
    if (!alMenosUnoSeleccionado) {
        errorSpan.textContent = 'Debe seleccionar al menos un interés';
        return { valido: false, mensaje: 'Debe seleccionar al menos un interés' };
    } else {
        errorSpan.textContent = '';
        return { valido: true };
    }
}

function validarHorarioGrupo(){
    const horarioRadios = document.querySelectorAll('input[name="horario"]');
    const errorSpan = document.querySelector('.form-group .error-text');
    const seleccionado = [...horarioRadios].some(radio => radio.checked);
    
    if (!seleccionado) {
        errorSpan.textContent = 'Debe seleccionar un horario';
        return { valido: false, mensaje: 'Debe seleccionar un horario' };
    } else {
        errorSpan.textContent = '';
        return { valido: true };
    }
}
function validarFecha(valor) {
    return !valor
        ? { valido: false, mensaje: 'Debe seleccionar una fecha' }
        : { valido: true };
    
}

function validarHora(valor) {
    return !valor
        ? { valido: false, mensaje: 'Debe seleccionar una hora' }
        : { valido: true };
}

function validarTerminos(input) {
    const errorSpan = input.parentElement.querySelector('.error-text-inline');
    if (!input.checked) {
        errorSpan.textContent = 'Debe aceptar los términos';
        return false;
    }
    errorSpan.textContent = '';
    return true;
}
