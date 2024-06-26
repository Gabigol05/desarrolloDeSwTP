const express = require("express");

// crear servidor
const app = express();
app.use(express.json()); // para poder leer json en el body


require("./base-orm/sqlite-init");  // crear base si no existe

const cors = require("cors");
app.use(
  cors({
    origin: "*", // origin: 'https://dds-frontend.azurewebsites.net'
  })
);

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

/*faltan implementar estas rutas...........
const provinciasRouter = require("./routes/provincias");
app.use(provinciasRouter);*/

// const especialidadesRouter = require("./routes/especialidades");
// app.use(especialidadesRouter);

//levantar servidor
/*const port = 4000;
app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
});*/




// levantar servidor
if (!module.parent) {   // si no es llamado por otro módulo, es decir, si es el módulo principal -> levantamos el servidor
    const port = process.env.PORT || 4000;   // en producción se usa el puerto de la variable de entorno PORT
    app.locals.fechaInicio = new Date();
    app.listen(port, () => {
      console.log(`sitio escuchando en el puerto ${port}`);
    });
  }  


module.exports = app; // para testing*/