const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");
const auth = require("../seguridad/auth");

//agregar auth.authenticateJWT,
router.get("/api/pacientes",  async function (req, res, next) {

//login
  // const { rol, idp } = res.locals.user;

  // if (rol !== "admin") {
  //   // Si no es admin, obtener el idPaciente del token y buscar en la tabla pacientes

  //   let paciente = await db.pacientes.findOne({

  //     include: {
  //       model: db.provincias,
  //       attributes: ["Nombre"], // Solo incluir el nombre de la provincia
  //     },
  //     attributes: [
  //       "IdPaciente",
  //       "NumDoc",
  //       "Nombre",
  //       "Apellido",
  //       "Mail",
  //       "FechaNac",
  //       "Direcc",
  //     ],
  //     where: { IdPaciente: idp },
  //   });

  //   if (!paciente) {
  //     return res.status(404).json({ message: "Paciente no encontrado" });
  //   }

  //   return res.json(
  //     {
  //       IdPaciente: paciente.IdPaciente,
  //       NumDoc: paciente.NumDoc,
  //       Nombre: paciente.Nombre,
  //       Apellido: paciente.Apellido,
  //       Provincia: paciente.provincia ? paciente.provincia.Nombre : "", // Obtener el nombre de la especialidad
  //       Mail: paciente.Mail,
  //       FechaNac: paciente.FechaNac,
  //       Direcc: paciente.Direcc,
  //     }
  //   );
  //   //return res.json(paciente);
  // }

  // Lógica para administradores
  let where = {};
  if (req.query.Nombre) {
    where.Nombre = {
      [Op.like]: "%" + req.query.Nombre + "%",
    };
  }
  if (req.query.Activo !== undefined) {
    where.Activo = req.query.Activo === "true";
  }
  const Pagina = Math.max(1, parseInt(req.query.Pagina, 10) || 1);
  const TamañoPagina = 10;
  const { count, rows } = await db.pacientes.findAndCountAll({

    include: {
      model: db.provincias,
      attributes: ["Nombre"], // Solo incluir el nombre de la provincia
    },
    attributes: [
      "IdPaciente",
      "NumDoc",
      "Nombre",
      "Apellido",
      "Mail",
      "FechaNac",
      "Direcc",
    ],
    order: [["NumDoc", "ASC"]],
    where,
    offset: (Pagina - 1) * TamañoPagina,
    limit: TamañoPagina,
  });

  const formattedRows = rows.map(paciente => ({
    IdPaciente: paciente.IdPaciente,
    NumDoc: paciente.NumDoc,
    Nombre: paciente.Nombre,
    Apellido: paciente.Apellido,
    Provincia: paciente.provincia ? paciente.provincia.Nombre : "", // Obtener el nombre de la especialidad
    Mail: paciente.Mail,
    FechaNac: paciente.FechaNac,
    Direcc: paciente.Direcc,
  }));

  return res.json({ Items: formattedRows, RegistrosTotal: count })

});


//agregar auth.authenticateJWT,
router.get("/api/pacientes/:id",  async function (req, res, next) {

  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }

  let item = await db.pacientes.findOne({

    include: {
      model: db.provincias,
      attributes: ["Nombre"], // Solo incluir el nombre de la provincia
    },
    attributes: [
      "IdPaciente",
      "NumDoc",
      "Nombre",
      "Apellido",
      "Mail",
      "FechaNac",
      "Direcc",
    ],
    where: { IdPaciente: req.params.id },
  });
  if (item) {
    //necesito que me devuelva el nombre de la provincia
    const formattedRows = {
      IdPaciente: item.IdPaciente,
      NumDoc: item.NumDoc,
      Nombre: item.Nombre,
      Apellido: item.Apellido,
      Provincia: item.provincia ? item.provincia.Nombre : "", // Obtener el nombre de la especialidad
      Mail: item.Mail,
      FechaNac: item.FechaNac,
      Direcc: item.Direcc,
    };
    return res.json(formattedRows);
  } else {
    return res.status(404).json({ message: "Sucursal no encontrada" });
  }
});


//agregar auth.authenticateJWT,
router.post("/api/pacientes/",  async (req, res) => {
  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }

  try {
    let data = await db.pacientes.create({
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
      res.status(400).json({ message: messages });
    } else {
      // si son errores desconocidos, los dejamos que los controle el middleware de errores
      throw err;
    }
  }
});

//agregar auth.authenticateJWT,
router.put("/api/pacientes/:id",  async (req, res) => {
  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }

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
    res.sendStatus(204).json(item);
  } catch (err) {
    if (err instanceof ValidationError) {
      // si son errores de validación, los devolvemos
      let messages = '';
      err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
      res.status(400).json({ message: messages });
    } else {
      // si son errores desconocidos, los dejamos que los controle el middleware de errores
      throw err;
    }
  }
});


//agregar auth.authenticateJWT,
router.delete("/api/pacientes/:id", async (req, res) => {
  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }
  // #swagger.tags = ['Articulos']
  // #swagger.summary = 'elimina un Articulo'
  // #swagger.parameters['id'] = { description: 'identificador del Articulo..' }

  let bajaFisica = true;

  if (bajaFisica) {
    // baja fisica
    let filasBorradas = await db.pacientes.destroy({
      where: { IdPaciente: req.params.id },
    });
    if (filasBorradas == 1) {
      res.json({ status: "ok" });
    }
    else res.sendStatus(404);
  } else {
    res.sendStatus(404);
    res.json({ message: "No se permite la baja lógica" });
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
    }
  }
});
*/
  }
});
module.exports = router;