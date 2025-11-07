function validarFormulario() {
    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let password = document.getElementById("password").value;
    let area = document.getElementById("area").value;
    let fecha = document.getElementById("fecha").value;
    let acepto = document.getElementById("acepto").checked;

    if (nombre === "" || apellidos === "" || telefono === "" || password === "" || area === "" || fecha === "") {
        alert("Por favor llena todos los campos.");
        return false;
    }

    let regexTelefono = /^\d{3}\s\d{2}\s\d{2}\s\d{2}$/;
    if (!regexTelefono.test(telefono)) {
        alert("El teléfono debe tener el formato: 123 45 67 89");
        return false;
    }

    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return false;
    }

    if (!acepto) {
        alert("Debes aceptar los términos de protección de datos.");
        return false;
    }

    alert("Cuenta creada correctamente. Ahora puedes seleccionar tus libros.");
    return false;
}

function calcularTotal() {
    let precio = parseFloat(document.getElementById("precio").value);
    let iva = parseFloat(document.getElementById("iva").value);

    if (isNaN(precio)) {
        alert("Por favor, ingresa un precio válido.");
        return false;
    }

    let total = precio + (precio * iva);
    document.getElementById("resultado").value = total.toFixed(2) + " MXN";

    return false;
}
