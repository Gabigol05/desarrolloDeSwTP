const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");
const auth = require("../seguridad/auth");

/*agregar auth.authenticateJWT,*/
router.get("/api/pacientes", auth.authenticateJWT, async function (req, res, next) {

    
      /*
      const { rol } = res.locals.user;
    if (rol !== "admin") {
      return res.status(403).json({ message: "usuario no autorizado!" });

      const { idPaciente } = res.locals.user; // Asumimos que el token JWT incluye idPaciente

  let paciente = await db.pacientes.findOne({
    attributes: [
      "IdPaciente",
      "NumDoc",
      "Nombre",
      "Apellido",
      "Mail",
      "FechaNac",
      "Provincia",
      "Direcc",
    ],
    where: { IdPaciente: idPaciente },
  });

  if (!paciente) {
    return res.status(404).json({ message: "Paciente no encontrado" });
  }

  res.json(paciente);
});
    }*/
  let where = {};
  if (req.query.Nombre != undefined && req.query.Nombre !== "") {
    where.Nombre = {
      [Op.like]: "%" + req.query.Nombre + "%",
    };
  }
  if (req.query.Activo != undefined && req.query.Activo !== "") {
    // true o false en el modelo, en base de datos es 1 o 0
    // convertir el string a booleano
    where.Activo = req.query.Activo === "true";
  }
  const Pagina = req.query.Pagina ?? 1;
  const TamañoPagina = 10;
  const { count, rows } = await db.pacientes.findAndCountAll({
    attributes: [
      "IdPaciente",
      "NumDoc",
      "Nombre",
      "Apellido",
      "Mail",
      "FechaNac",
      "Provincia",
      "Direcc",
    ],
    order: [["NumDoc", "ASC"]],
    where,
    offset: (Pagina - 1) * TamañoPagina,
    limit: TamañoPagina,
  });

  return res.json({ Items: rows, RegistrosTotal: count });
});

router.get("/api/pacientes/:id",auth.authenticateJWT, async function (req, res, next) {

    const { rol } = res.locals.user;
      if (rol !== "admin") {
        return res.status(403).json({ message: "usuario no autorizado!" });
      }
  
  let items = await db.pacientes.findOne({
    attributes: [
      "IdPaciente",
      "NumDoc",
      "Nombre",
      "Apellido",
      "Mail",
      "FechaNac",
      "Provincia",
      "Direcc",
    ],
    where: { IdPaciente: req.params.id },
  });
  res.json(items);
});

router.post("/api/pacientes/",auth.authenticateJWT, async (req, res) => {

    const { rol } = res.locals.user;
      if (rol !== "admin") {
        return res.status(403).json({ message: "usuario no autorizado!" });
      }
    
  try {
    let data = await db.pacientes.create({
      IdPaciente: req.body.IdPaciente,
      NumDoc: req.body.NumDoc,
      Nombre: req.body.Nombre,
      Apellido: req.body.Apellido,
      Mail: req.body.Mail,
      FechaNac: req.body.FechaNac,
      Provincia: req.body.Provincia,
      Direcc: req.body.Direcc,
    });
    res.status(200).json(data.dataValues); // devolvemos el registro agregado!
  } catch (err) {
    if (err instanceof ValidationError) {
      // si son errores de validación, los devolvemos
      let messages = '';
      err.errors.forEach((x) => messages += (x.path ?? 'campo') + ": " + x.message + '\n');
      res.status(400).json({message : messages});
    } else {
      // si son errores desconocidos, los dejamos que los controle el middleware de errores
      throw err;
    }
  }
});

router.put("/api/pacientes/:id",auth.authenticateJWT, async (req, res) => {

    const { rol } = res.locals.user;
      if (rol !== "admin") {
        return res.status(403).json({ message: "usuario no autorizado!" });
      }

  try {
    let item = await db.pacientes.findOne({
      attributes: [
        "IdPaciente",
        "NumDoc",
        "Nombre",
        "Apellido",
        "Mail",
        "FechaNac",
        "Provincia",
        "Direcc",
      ],
      where: { IdPaciente: req.params.id },
    });
    if (!item) {
      res.status(404).json({ message: "Paciente no encontrado" });
      return;
    }
    IdPaciente = req.body.IdPaciente,
      item.NumDoc = req.body.NumDoc,
      item.Nombre = req.body.Nombre,
      item.Apellido = req.body.Apellido,
      item.Mail = req.body.Mail,
      item.FechaNac = req.body.FechaNac,
      item.Provincia = req.body.Provincia,
      item.Direcc = req.body.Direcc,
    await item.save();

    // otra forma de hacerlo
    // let data = await db.articulos.update(
    //   {
    //     Nombre: req.body.Nombre,
    //     Precio: req.body.Precio,
    //     CodigoDeBarra: req.body.CodigoDeBarra,
    //     IdArticuloFamilia: req.body.IdArticuloFamilia,
    //     Stock: req.body.Stock,
    //     FechaAlta: req.body.FechaAlta,
    //     Activo: req.body.Activo,
    //   },
    //   { where: { IdArticulo: req.params.id } }
    // );
    res.sendStatus(204);
  } catch (err) {
    if (err instanceof ValidationError) {
      // si son errores de validación, los devolvemos
      let messages = '';
      err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
      res.status(400).json({message : messages});
    } else {
      // si son errores desconocidos, los dejamos que los controle el middleware de errores
      throw err;
    }
  }
});

router.delete("/api/pacientes/:id",auth.authenticateJWT, async (req, res) => {

    const { rol } = res.locals.user;
    if (rol !== "admin") {
        return res.status(403).json({ message: "usuario no autorizado!" });
    }
  // #swagger.tags = ['Articulos']
  // #swagger.summary = 'elimina un Articulo'
  // #swagger.parameters['id'] = { description: 'identificador del Articulo..' }

  let bajaFisica = false;

  if (bajaFisica) {
    // baja fisica
    let filasBorradas = await db.pacientes.destroy({
      where: { IdPaciente: req.params.id },
    });
    if (filasBorradas == 1) res.sendStatus(200);
    else res.sendStatus(404);
  } else {
    // baja lógica
    /*
    try {
      let data = await db.sequelize.query(
        "UPDATE pacientes SET Activo = case when Activo = 1 then 0 else 1 end WHERE IdPaciente = :IdPaciente",
        {
          replacements: { IdPaciente: +req.params.id },
        }
      );
      res.sendStatus(200);
    } catch (err) {
      if (err instanceof ValidationError) {
        // si son errores de validación, los devolvemos
        const messages = err.errors.map((x) => x.message);
        res.status(400).json(messages);
      } else {
        // si son errores desconocidos, los dejamos que los controle el middleware de errores
        throw err;
      }
    }*/
  }
});


module.exports = router;