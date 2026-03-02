// ACTUALIZAR VISTA PREVIA
document.querySelectorAll("input, textarea").forEach(input => {
    input.addEventListener("input", actualizarPreview);
});

function actualizarPreview() {
    document.getElementById("nombrePreview").innerText =
        document.getElementById("nombre").value;

    document.getElementById("profesionPreview").innerText =
        document.getElementById("profesion").value;

    document.getElementById("correoPreview").innerText =
        document.getElementById("correo").value;

    document.getElementById("telefonoPreview").innerText =
        document.getElementById("telefono").value;

    document.getElementById("direccionPreview").innerText =
        document.getElementById("direccion").value;

    document.getElementById("perfilPreview").innerText =
        document.getElementById("perfil").value;

    document.getElementById("educacionPreview").innerText =
        document.getElementById("educacion").value;

    document.getElementById("experienciaPreview").innerText =
        document.getElementById("experiencia").value;

    document.getElementById("habilidadesPreview").innerText =
        document.getElementById("habilidades").value;

    document.getElementById("idiomasPreview").innerText =
        document.getElementById("idiomas").value;
}

// IMAGEN
document.getElementById("imagen").addEventListener("change", function(event) {
    const reader = new FileReader();
    reader.onload = function() {
        document.getElementById("fotoPreview").src = reader.result;
    };
    reader.readAsDataURL(event.target.files[0]);
});

// MODO OSCURO
function modoOscuro() {
    document.body.classList.toggle("dark-mode");
}

// DESCARGAR PDF
function descargarPDF() {
    const elemento = document.getElementById("cv");

    html2pdf()
        .set({
            margin: 0.5,
            filename: "Curriculum.pdf",
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
        })
        .from(elemento)
        .save();
}