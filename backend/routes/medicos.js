const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");
const auth = require("../seguridad/auth");

//agregar auth.authenticateJWT,
router.get("/api/medicos", async function (req, res, next) {
//revisar 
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
  const TamañoPagina = 15;
  const { count, rows } = await db.medicos.findAndCountAll({
    include: {
        model: db.especialidades,
        attributes: ["Nombre"], // Solo incluir el nombre de la especialidad
      },
    attributes: [
      "Matricula",
      "NumDoc",
      "Nombre",
      "Apellido",
    ],
    order: [["Matricula", "ASC"]],
    where,
    offset: (Pagina - 1) * TamañoPagina,
    limit: TamañoPagina,
  });

  const formattedRows = rows.map(medico => ({
    Matricula: medico.Matricula,
    NumDoc: medico.NumDoc,
    Nombre: medico.Nombre,
    Apellido: medico.Apellido,
    Especialidad: medico.especialidade ? medico.especialidade.Nombre : "" // Obtener el nombre de la especialidad
  }));

  return res.json({ Items: formattedRows, RegistrosTotal: count })
});


router.get("/api/medicos/:Matricula", async function (req, res, next) {
  let item = await db.medicos.findOne({
    include: {
        model: db.especialidades,
        attributes: ["Nombre"], // Solo incluir el nombre de la especialidad
      },
    attributes: [
      "Matricula",
      "NumDoc",
      "Nombre",
      "Apellido",
    ],
    where: { Matricula: req.params.Matricula },
  });
  if (item) {
    const formattedItem = {
      Matricula: item.Matricula,
      NumDoc: item.NumDoc,
      Nombre: item.Nombre,
      Apellido: item.Apellido,
      Especialidad: item.especialidade ? item.especialidade.Nombre : "" // Obtener el nombre de la especialidad
    };
    return res.json(formattedItem);
  } else {
    return res.status(404).json({ message: "Medico no encontrado" });
  }
});




//agregar auth.authenticateJWT,
// router.get("/api/medicos/:Matricula", async function (req, res, next) {
  
//   let rows = await db.medicos.findAll({
//     include: {
//         model: db.especialidades,
//         attributes: ["Nombre"], // Solo incluir el nombre de la especialidad
//       },
//     attributes: [
//         "Matricula",
//         "NumDoc",
//         "Nombre",
//         "Apellido",
//     ],
//     where: { Matricula: req.params.Matricula },
//   });
//   if (rows) {
//     const formattedRows = rows.map(medico => ({
//       Matricula: medico.Matricula,
//       NumDoc: medico.NumDoc,
//       Nombre: medico.Nombre,
//       Apellido: medico.Apellido,
//       Especialidad: medico.especialidade ? medico.especialidade.Nombre : "" // Obtener el nombre de la especialidad
//     }));
//     return res.json({ Items: formattedRows});
//   } else {
//     return res.json({ Items: [], RegistrosTotal: 0 });
//   }
// });
//agregar auth.authenticateJWT,
router.post("/api/medicos/", async (req, res) => {


  //login
    // const { rol } = res.locals.user;
    //   if (rol !== "admin") {
    //     return res.status(403).json({ message: "usuario no autorizado!" });
    //   }
    
  try {
    let data = await db.medicos.create({
      Matricula: req.body.Matricula,
      NumDoc: req.body.NumDoc,
      Nombre: req.body.Nombre,
      Apellido: req.body.Apellido,
      Especialidad: req.body.Especialidad,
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



//agregar auth.authenticateJWT,
router.put("/api/medicos/:id", async (req, res) => {
  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }

  try {
    let item = await db.medicos.findOne({
      attributes: [
        "Matricula",
        "NumDoc",
        "Nombre",
        "Apellido",
        "Especialidad",
      ],
      where: { Matricula: req.params.id },
    });

    if (!item) {
      return res.status(404).json({ message: "Medico no encontrado" });
    }

    item.NumDoc = req.body.NumDoc;
    item.Nombre = req.body.Nombre;
    item.Apellido = req.body.Apellido;
    item.Especialidad = req.body.Especialidad;
    await item.save();

    res.status(200).json(item); // Enviamos el objeto actualizado con un código 200
  } catch (err) {
    if (err instanceof ValidationError) {
      // Si son errores de validación, los devolvemos
      let messages = '';
      err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
      return res.status(400).json({ message: messages });
    } else {
      // Si son errores desconocidos, los dejamos que los controle el middleware de errores
      throw err;
    }
  }
});


// router.put("/api/medicos/:matricula", async (req, res) => {
//   try {
//     const { matricula } = req.params;
//     const { NumDoc, Nombre, Apellido, Especialidad } = req.body;

//     let medico = await db.medicos.findOne({
//       where: { Matricula: matricula },
//     });

//     if (!medico) {
//       return res.status(404).json({ message: "Medico no encontrado" });
//     }

//     // Actualizar los campos del médico
//     medico.NumDoc = NumDoc;
//     medico.Nombre = Nombre;
//     medico.Apellido = Apellido;
//     medico.Especialidad = Especialidad;

//     // Guardar los cambios en la base de datos
//     await medico.save();

//     // Devolver el médico actualizado como respuesta
//     res.status(200).json(medico);
//   } catch (err) {
//     if (err instanceof ValidationError) {
//       // Si son errores de validación, los devolvemos
//       let messages = '';
//       err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
//       return res.status(400).json({ message: messages });
//     } else {
//       // Si son errores desconocidos, los dejamos que los controle el middleware de errores
//       throw err;
//     }
//   }
// });



//agregar auth.authenticateJWT,
router.delete("/api/medicos/:id",  async (req, res) => {


  //login
  // const { rol } = res.locals.user;
  // if (rol !== "admin") {
  //   return res.status(403).json({ message: "usuario no autorizado!" });
  // }
  let bajaFisica = true;

  if (bajaFisica) {
    // baja fisica
    let filasBorradas = await db.medicos.destroy({
      where: { Matricula: req.params.id },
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