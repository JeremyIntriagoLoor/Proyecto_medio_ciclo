const cuerpo = document.getElementById("cuerpo");
const tabla = document.getElementById("tabla");
const vacio = document.getElementById("vacio");

const estadoMsg = document.createElement("p");
estadoMsg.id = "estado-api";
tabla.parentNode.insertBefore(estadoMsg, tabla);

async function eliminarCliente(id) {
  try {
    const res = await fetch(`/api/clientes/${id}`, { method: "DELETE" });
    const data = await res.json();

    if (!res.ok) {
      estadoMsg.textContent = data.error || "No se pudo eliminar el cliente.";
      return;
    }

    estadoMsg.textContent = `Cliente #${id} eliminado correctamente.`;
    await cargarClientes();
  } catch (err) {
    estadoMsg.textContent = "Error de conexión con el servidor al eliminar.";
  }
}

async function cargarClientes() {
  try {
    const res = await fetch("/api/clientes");
    if (!res.ok) {
      throw new Error("Respuesta no exitosa del servidor");
    }

    const clientes = await res.json();

    if (clientes.length === 0) {
      tabla.style.display = "none";
      vacio.style.display = "block";
      vacio.textContent = "Todavía no hay clientes guardados.";
      return;
    }

    vacio.style.display = "none";
    tabla.style.display = "table";
    cuerpo.innerHTML = "";

    clientes.forEach(function (c) {
      const fila = document.createElement("tr");

      [c.nombre, c.telefono, c.poliza, c.pago].forEach(function (dato) {
        const celda = document.createElement("td");
        celda.textContent = dato;
        fila.appendChild(celda);
      });

      const celdaAcciones = document.createElement("td");

      const linkEditar = document.createElement("a");
      linkEditar.href = `formulario.html?id=${c.id}`;
      linkEditar.textContent = "Editar";
      linkEditar.style.marginRight = "10px";

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => eliminarCliente(c.id));

      celdaAcciones.appendChild(linkEditar);
      celdaAcciones.appendChild(btnEliminar);
      fila.appendChild(celdaAcciones);

      cuerpo.appendChild(fila);
    });
  } catch (err) {
    tabla.style.display = "none";
    vacio.style.display = "block";
    vacio.textContent = "No se pudo cargar la lista. Verifica que el servidor esté encendido.";
  }
}

cargarClientes();