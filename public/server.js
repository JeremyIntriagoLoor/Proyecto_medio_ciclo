const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); 

["index.html", "formulario.html", "clientes.html", "formulario.js", "clientes.js", "style.css"]
  .forEach((archivo) => {
    app.get("/" + archivo, (req, res) => res.sendFile(path.join(__dirname, archivo)));
  });
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

let clientes = [];
let siguienteId = 1;

const CAMPOS = ["nombre", "telefono", "aseguradora", "poliza", "pago", "documentacion"];

function leerCliente(body = {}) {
  const cliente = {};
  CAMPOS.forEach((c) => {
    cliente[c] = typeof body[c] === "string" ? body[c].trim() : "";
  });
  return cliente;
}

function validar(c) {
  const errores = {};

  if (c.nombre.length < 3 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(c.nombre)) {
    errores.nombre = "El nombre debe tener al menos 3 letras y solo letras y espacios.";
  }
  if (!/^[0-9]{7,10}$/.test(c.telefono)) {
    errores.telefono = "El teléfono debe tener entre 7 y 10 dígitos.";
  }
  if (c.aseguradora.length < 2) {
    errores.aseguradora = "La aseguradora debe tener al menos 2 caracteres.";
  }
  if (!["Vida", "Salud", "Vehículo", "Hogar"].includes(c.poliza)) {
    errores.poliza = "La póliza debe ser Vida, Salud, Vehículo u Hogar.";
  }
  if (!["Efectivo", "Transferencia", "Tarjeta"].includes(c.pago)) {
    errores.pago = "El pago debe ser Efectivo, Transferencia o Tarjeta.";
  }
  if (!["Sí", "No"].includes(c.documentacion)) {
    errores.documentacion = "La documentación debe ser Sí o No.";
  }

  return errores;
}

app.get("/api/clientes", (req, res) => {
  res.json(clientes);
});

app.get("/api/clientes/:id", (req, res) => {
  const cliente = clientes.find((c) => c.id === Number(req.params.id));
  if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });
  res.json(cliente);
});

app.post("/api/clientes", (req, res) => {
  const datos = leerCliente(req.body);
  const errores = validar(datos);
  if (Object.keys(errores).length > 0) return res.status(400).json({ errores });

  const nuevo = { id: siguienteId++, ...datos };
  clientes.push(nuevo);
  res.status(201).json(nuevo);
});

app.put("/api/clientes/:id", (req, res) => {
  const posicion = clientes.findIndex((c) => c.id === Number(req.params.id));
  if (posicion === -1) return res.status(404).json({ error: "Cliente no encontrado" });

  const datos = leerCliente(req.body);
  const errores = validar(datos);
  if (Object.keys(errores).length > 0) return res.status(400).json({ errores });

  clientes[posicion] = { id: clientes[posicion].id, ...datos };
  res.json(clientes[posicion]);
});

app.delete("/api/clientes/:id", (req, res) => {
  const posicion = clientes.findIndex((c) => c.id === Number(req.params.id));
  if (posicion === -1) return res.status(404).json({ error: "Cliente no encontrado" });

  const [eliminado] = clientes.splice(posicion, 1);
  res.json({ mensaje: "Cliente eliminado", cliente: eliminado });
});

app.use((err, req, res, next) => {
  const estado = err.status || 500;
  res.status(estado).json({ error: estado === 400 ? "JSON no válido" : "Error del servidor" });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});