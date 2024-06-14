const express = require("express");

// crear servidor
const app = express();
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

/*faltan implementar estas rutas...........
const provinciasRouter = require("./routes/provincias");
app.use(provinciasRouter);*/


//levantar servidor
const port = 3000;
app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
});



/*
// levantar servidor
if (!module.parent) {   // si no es llamado por otro módulo, es decir, si es el módulo principal -> levantamos el servidor
    const port = process.env.PORT || 3000;   // en producción se usa el puerto de la variable de entorno PORT
    app.locals.fechaInicio = new Date();
    app.listen(port, () => {
      console.log(`sitio escuchando en el puerto ${port}`);
    });
  }  
*/

/*const pacientesmockRouter = require("./routes/pacientesmock");
app.use(pacientesmockRouter);
*/
/*const articulosfamiliasRouter = require("./routes/articulosfamilias");
app.use(articulosfamiliasRouter);

const articulosRouter = require("./routes/articulos");
app.use(articulosRouter);

const seguridadRouter = require("./routes/seguridad");
app.use(seguridadRouter);

module.exports = app; // para testing*/