const formulario = document.getElementById("formulario");
const params = new URLSearchParams(window.location.search);
const clienteId = params.get("id");

function mostrarError(campo, texto) {
  document.getElementById("error-" + campo).textContent = texto;
}

function mostrarMensaje(texto, esError) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.className = esError ? "mensaje-error" : "mensaje-exito";
}

function validar() {
  let correcto = true;

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const aseguradora = document.getElementById("aseguradora").value.trim();
  const poliza = document.getElementById("poliza").value;
  const pago = document.getElementById("pago").value;
  const documentacion = document.getElementById("documentacion").value;

  if (nombre === "") {
    mostrarError("nombre", "El nombre es obligatorio.");
    correcto = false;
  } else if (nombre.length < 3) {
    mostrarError("nombre", "El nombre debe tener al menos 3 letras.");
    correcto = false;
  } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(nombre)) {
    mostrarError("nombre", "El nombre solo puede tener letras y espacios.");
    correcto = false;
  } else {
    mostrarError("nombre", "");
  }

  if (telefono === "") {
    mostrarError("telefono", "El teléfono es obligatorio.");
    correcto = false;
  } else if (!/^[0-9]+$/.test(telefono)) {
    mostrarError("telefono", "El teléfono solo puede tener números.");
    correcto = false;
  } else if (telefono.length < 7 || telefono.length > 10) {
    mostrarError("telefono", "El teléfono debe tener entre 7 y 10 dígitos.");
    correcto = false;
  } else {
    mostrarError("telefono", "");
  }

  if (aseguradora === "") {
    mostrarError("aseguradora", "La aseguradora es obligatoria.");
    correcto = false;
  } else if (aseguradora.length < 2) {
    mostrarError("aseguradora", "La aseguradora debe tener al menos 2 caracteres.");
    correcto = false;
  } else {
    mostrarError("aseguradora", "");
  }

  if (poliza === "") {
    mostrarError("poliza", "Selecciona un tipo de póliza.");
    correcto = false;
  } else {
    mostrarError("poliza", "");
  }

  if (pago === "") {
    mostrarError("pago", "Selecciona una forma de pago.");
    correcto = false;
  } else {
    mostrarError("pago", "");
  }

  if (documentacion === "") {
    mostrarError("documentacion", "Indica si la documentación está completa.");
    correcto = false;
  } else {
    mostrarError("documentacion", "");
  }

  return correcto;
}

async function cargarClienteParaEditar() {
  if (!clienteId) return;

  const titulo = document.querySelector("h1");
  const boton = formulario.querySelector("button[type='submit']");
  const mensaje = document.getElementById("mensaje");

  if (titulo) titulo.textContent = `Editar cliente #${clienteId}`;
  if (boton) boton.textContent = "Actualizar";

  try {
    const res = await fetch(`/api/clientes/${clienteId}`);
    const data = await res.json();

    if (!res.ok) {
      mostrarMensaje(data.error || "No se encontró el cliente a editar.", true);
      return;
    }

    document.getElementById("nombre").value = data.nombre || "";
    document.getElementById("telefono").value = data.telefono || "";
    document.getElementById("aseguradora").value = data.aseguradora || "";
    document.getElementById("poliza").value = data.poliza || "";
    document.getElementById("pago").value = data.pago || "";
    document.getElementById("documentacion").value = data.documentacion || "";
  } catch (err) {
    mostrarMensaje("No se pudo conectar con el servidor para cargar el cliente.", true);
  }
}

formulario.addEventListener("submit", async function (e) {
  e.preventDefault();

  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = "";

  if (!validar()) {
    return;
  }

  const cliente = {
    nombre: document.getElementById("nombre").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    aseguradora: document.getElementById("aseguradora").value.trim(),
    poliza: document.getElementById("poliza").value,
    pago: document.getElementById("pago").value,
    documentacion: document.getElementById("documentacion").value
  };

  const url = clienteId ? `/api/clientes/${clienteId}` : "/api/clientes";
  const method = clienteId ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    });

    const data = await res.json();

    if (!res.ok) {
      if (data.errores) {
        Object.entries(data.errores).forEach(([campo, texto]) => {
          mostrarError(campo, texto);
        });
      }
      mostrarMensaje(data.error || "Error al guardar los datos.", true);
      return;
    }

    if (clienteId) {
      mostrarMensaje(`Cliente #${data.id} actualizado correctamente.`, false);
    } else {
      formulario.reset();
      mostrarMensaje(`Cliente guardado correctamente (ID: ${data.id}).`, false);
    }
  } catch (err) {
    mostrarMensaje("Error de conexión con el servidor. Verifica que esté encendido.", true);
  }
});

cargarClienteParaEditar();