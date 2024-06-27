const express = require("express");
const cors = require('cors');
// crear servidor
const app = express();

// Aplicar CORS a todas las respuestas
app.use(cors());

app.use(express.json()); // para poder leer json en el body

require("./base-orm/sqlite-init");  // crear base si no existe

// controlar ruta
app.get("/", (req, res) => {
  res.send("Backend inicial");
});

const pacientesRouter = require("./routes/pacientes");
app.use(pacientesRouter);

const seguridadRouter = require("./routes/seguridad");
app.use(seguridadRouter);

const medicosRouter = require("./routes/medicos");
app.use(medicosRouter);

const sucursalesRouter = require("./routes/sucursales");
app.use(sucursalesRouter);

const tratamientoRouter = require("./routes/tratamientos");
app.use(tratamientoRouter);

const serviciosRouter = require("./routes/servicios");
app.use(serviciosRouter);

const provinciasRouter = require("./routes/provincias");
app.use(provinciasRouter);

const obraSocialRouter = require("./routes/obraSocial");
app.use(obraSocialRouter);

const especialidadesRouter = require("./routes/especialidades");
app.use(especialidadesRouter);

// Aquí continúan tus rutas...

//levantar servidor
const port = 4000;
app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
});

module.exports = app; // para testing