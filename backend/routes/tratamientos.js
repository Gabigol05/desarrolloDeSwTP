
const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");




router.get("/api/tratamientos", async function (req, res, next) {
    const { count, rows } = await db.tratamientos.findAndCountAll({

            include: [{
              model: db.pacientes,
              attributes: ["Nombre"], // Solo incluir el nombre del paciente
            },
            {
                model: db.medicos,
                attributes: ["Nombre"], // Solo incluir el nombre del medico
            },],
            attributes: [
                "IdTratamiento",
                "Descripcion",
                "Medico",
                "Paciente",
            ],
            order: [["IdTratamiento", "ASC"]],
          });
        
          const formattedRows = rows.map(tratamiento => ({
            IdTratamiento: tratamiento.IdTratamiento,
            Descripcion: tratamiento.Descripcion,
            Medico: tratamiento.medico ? tratamiento.medico.Nombre : "", // Obtener el nombre del medico
            Paciente: tratamiento.paciente ? tratamiento.paciente.Nombre : "", // Obtener el nombre del paciente
          }));
        
          return res.json({ Items: formattedRows, RegistrosTotal: count })
        
        });


router.get("/api/tratamientos/:id", async function (req, res, next) {
    let item = await db.tratamientos.findOne({
        include: [{
            model: db.pacientes,
            attributes: ["Nombre"], // Solo incluir el nombre del paciente
            },
            {
                model: db.medicos,
                attributes: ["Nombre"], // Solo incluir el nombre del medico
            },],
        attributes: [
            "IdTratamiento",
            "Descripcion",
            "Medico",
            "Paciente",
        ],
        where: { IdTratamiento: req.params.id },
    });
    if (item) {
        const formattedRows = {
            IdTratamiento: item.IdTratamiento,
            Descripcion: item.Descripcion,
            Medico: item.medico ? item.medico.Nombre : "", // Obtener el nombre del medico
            Paciente: item.paciente ? item.paciente.Nombre : "", // Obtener el nombre del paciente
        };
        return res.json(formattedRows);
    } else {
        return res.status(404).json({ message: "Tratamiento no encontrado" });
    }
});


async function verificarPaciente(pacienteId) {
    const paciente = await db.pacientes.findByPk(pacienteId);
    return !!paciente;
  }
  
  async function verificarMedico(medicoId) {
    const medico = await db.medicos.findByPk(medicoId);
    return !!medico;
  }



router.post("/api/tratamientos/", async (req, res) => {
    try {
        if (await verificarPaciente(req.body.Paciente) === true, await verificarMedico(req.body.Medico) === true) {
            try {
                let data = await db.tratamientos.create({
                    Descripcion: req.body.Descripcion,
                    Medico: req.body.Medico,
                    Paciente: req.body.Paciente,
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
        } else {
            res.status(404).json({ message: "Medico o Paciente no encontrado" });
        }
    } catch (err) {
        res.status(404).json({ message: "Medico o Paciente no encontrado" });
    } 
});


// router.put("/api/tratamientos/:id", async (req, res) => {
//     try {
//         if (await verificarPaciente(req.body.Paciente) === true, await verificarMedico(req.body.Medico) === true) {
//             try {
//                 let item = await db.tratamientos.findOne({
//                     attributes: [
//                         "IdTratamiento",
//                         "Descripcion",
//                         "Medico",
//                         "Paciente",
//                     ],
//                     where: { IdTratamiento: req.params.id },
//                 });
//                 if (!item) {
//                     res.status(404).json({ message: "Tratamiento no encontrado" });
//                     return;
//                 }
//                 IdTratamiento = req.body.IdTratamiento,
//                 item.Descripcion = req.body.Descripcion,
//                 item.Medico = req.body.Medico,
//                 item.Paciente = req.body.Paciente,
//                 await item.save();
//                 res.sendStatus(204).json(item);
//             } catch (err) {
//                 if (err instanceof ValidationError) {
//                     // si son errores de validación, los devolvemos
//                     let messages = '';
//                     err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
//                     res.status(400).json({ message: messages });
//                 } else {
//                     // si son errores desconocidos, los dejamos que los controle el middleware de errores
//                     throw err;
//                 }
//             }
//         } else {
//             res.status(404).json({ message: "Medico o Paciente no encontrado" });
//         }
//     } catch (err) {
//         res.status(404).json({ message: "Medico o Paciente no encontrado" });
//     }
// });






router.put("/api/tratamientos/:id", async (req, res) => {
    try {
        // Verificar si existe el Paciente y el Medico
        if (await verificarPaciente(req.body.Paciente) && await verificarMedico(req.body.Medico)) {
            // Buscar el tratamiento a actualizar
            let item = await db.tratamientos.findOne({
                attributes: ["IdTratamiento", "Descripcion", "Medico", "Paciente"],
                where: { IdTratamiento: req.params.id },
            });

            if (!item) {
                // Si no se encuentra el tratamiento, devolver un 404
                res.status(404).json({ message: "Tratamiento no encontrado" });
                return;
            }

            // Actualizar los campos del tratamiento
            item.Descripcion = req.body.Descripcion;
            item.Medico = req.body.Medico;
            item.Paciente = req.body.Paciente;

            // Guardar los cambios en la base de datos
            await item.save();

            // Enviar respuesta de éxito
            res.status(204).json(item);
        } else {
            // Si no se encuentra el Medico o el Paciente, devolver un 404
            res.status(404).json({ message: "Medico o Paciente no encontrado" });
        }
    } catch (err) {
        // Capturar cualquier error no esperado
        console.error(err);
        res.status(500).json({ message: "Error interno del servidor" });
    }
});


router.delete("/api/tratamientos/:id", async (req, res) => {
    let bajaFisica = true;
    if (bajaFisica) {
        // baja fisica
        let filasBorradas = await db.tratamientos.destroy({
            where: { IdTratamiento: req.params.id },
        });
        if (filasBorradas == 1) {
            res.json({ status: "ok" });
        } else {
            res.sendStatus(404);
        }
    } else {
        res.sendStatus(404);
        res.json({ message: "No se permite la baja lógica" });
    }
});




module.exports = router;






// const express = require("express");
// const router = express.Router();
// const db = require("../base-orm/sequelize-init");
// const { Op, ValidationError } = require("sequelize");
// const auth = require("../seguridad/auth");


// router.get("/api/tratamientos", auth.authenticateJWT, async function (req, res, next) {


//   const { rol, idp } = res.locals.user;

//   if (rol !== "admin") {
//     // Si no es admin, obtener el idPaciente del token y buscar en la tabla pacientes

//     let tratamiento = await db.tratamientos.findOne({

//       include: {
//         model: db.provincias,
//         // // attributes: ["Nombre"], // Solo incluir el nombre de la provincia
//       },
//       attributes: [
//         "IdPaciente",
//         "NumDoc",
//         "Nombre",
//         "Apellido",
//         "Mail",
//         "FechaNac",
//         "Direcc",
//       ],
//       where: { IdPaciente: idp },
//     });

//     if (!paciente) {
//       return res.status(404).json({ message: "Paciente no encontrado" });
//     }

//     return res.json(
//       {
//         IdPaciente: paciente.IdPaciente,
//         NumDoc: paciente.NumDoc,
//         Nombre: paciente.Nombre,
//         Apellido: paciente.Apellido,
//         Provincia: paciente.provincia ? paciente.provincia.Nombre : "", // Obtener el nombre de la especialidad
//         Mail: paciente.Mail,
//         FechaNac: paciente.FechaNac,
//         Direcc: paciente.Direcc,
//       }
//     );
//     //return res.json(paciente);
//   }

//   // Lógica para administradores
//   let where = {};
//   if (req.query.Nombre) {
//     where.Nombre = {
//       [Op.like]: "%" + req.query.Nombre + "%",
//     };
//   }
//   if (req.query.Activo !== undefined) {
//     where.Activo = req.query.Activo === "true";
//   }
//   const Pagina = Math.max(1, parseInt(req.query.Pagina, 10) || 1);
//   const TamañoPagina = 10;
//   const { count, rows } = await db.pacientes.findAndCountAll({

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
//     order: [["NumDoc", "ASC"]],
//     where,
//     offset: (Pagina - 1) * TamañoPagina,
//     limit: TamañoPagina,
//   });

//   const formattedRows = rows.map(paciente => ({
//     IdPaciente: paciente.IdPaciente,
//     NumDoc: paciente.NumDoc,
//     Nombre: paciente.Nombre,
//     Apellido: paciente.Apellido,
//     Provincia: paciente.provincia ? paciente.provincia.Nombre : "", // Obtener el nombre de la especialidad
//     Mail: paciente.Mail,
//     FechaNac: paciente.FechaNac,
//     Direcc: paciente.Direcc,
//   }));

//   return res.json({ Items: formattedRows, RegistrosTotal: count })

// });

// router.get("/api/pacientes/:id", auth.authenticateJWT, async function (req, res, next) {

//   const { rol } = res.locals.user;
//   if (rol !== "admin") {
//     return res.status(403).json({ message: "usuario no autorizado!" });
//   }

//   let item = await db.pacientes.findOne({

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
//     where: { IdPaciente: req.params.id },
//   });
//   if (item) {
//     //necesito que me devuelva el nombre de la provincia
//     const formattedRows = {
//       IdPaciente: item.IdPaciente,
//       NumDoc: item.NumDoc,
//       Nombre: item.Nombre,
//       Apellido: item.Apellido,
//       Provincia: item.provincia ? item.provincia.Nombre : "", // Obtener el nombre de la especialidad
//       Mail: item.Mail,
//       FechaNac: item.FechaNac,
//       Direcc: item.Direcc,
//     };
//     return res.json(formattedRows);
//   } else {
//     return res.status(404).json({ message: "Sucursal no encontrada" });
//   }
// });

// router.post("/api/pacientes/", auth.authenticateJWT, async (req, res) => {

//   const { rol } = res.locals.user;
//   if (rol !== "admin") {
//     return res.status(403).json({ message: "usuario no autorizado!" });
//   }

//   try {
//     let data = await db.pacientes.create({
//       NumDoc: req.body.NumDoc,
//       Nombre: req.body.Nombre,
//       Apellido: req.body.Apellido,
//       Mail: req.body.Mail,
//       FechaNac: req.body.FechaNac,
//       Provincia: req.body.Provincia,
//       Direcc: req.body.Direcc,
//     });
//     res.status(200).json(data.dataValues); // devolvemos el registro agregado!
//   } catch (err) {
//     if (err instanceof ValidationError) {
//       // si son errores de validación, los devolvemos
//       let messages = '';
//       err.errors.forEach((x) => messages += (x.path ?? 'campo') + ": " + x.message + '\n');
//       res.status(400).json({ message: messages });
//     } else {
//       // si son errores desconocidos, los dejamos que los controle el middleware de errores
//       throw err;
//     }
//   }
// });

// router.put("/api/pacientes/:id", auth.authenticateJWT, async (req, res) => {

//   const { rol } = res.locals.user;
//   if (rol !== "admin") {
//     return res.status(403).json({ message: "usuario no autorizado!" });
//   }

//   try {
//     let item = await db.pacientes.findOne({
//       attributes: [
//         "IdPaciente",
//         "NumDoc",
//         "Nombre",
//         "Apellido",
//         "Mail",
//         "FechaNac",
//         "Provincia",
//         "Direcc",
//       ],
//       where: { IdPaciente: req.params.id },
//     });
//     if (!item) {
//       res.status(404).json({ message: "Paciente no encontrado" });
//       return;
//     }
//     IdPaciente = req.body.IdPaciente,
//       item.NumDoc = req.body.NumDoc,
//       item.Nombre = req.body.Nombre,
//       item.Apellido = req.body.Apellido,
//       item.Mail = req.body.Mail,
//       item.FechaNac = req.body.FechaNac,
//       item.Provincia = req.body.Provincia,
//       item.Direcc = req.body.Direcc,
//       await item.save();

//     // otra forma de hacerlo
//     // let data = await db.articulos.update(
//     //   {
//     //     Nombre: req.body.Nombre,
//     //     Precio: req.body.Precio,
//     //     CodigoDeBarra: req.body.CodigoDeBarra,
//     //     IdArticuloFamilia: req.body.IdArticuloFamilia,
//     //     Stock: req.body.Stock,
//     //     FechaAlta: req.body.FechaAlta,
//     //     Activo: req.body.Activo,
//     //   },
//     //   { where: { IdArticulo: req.params.id } }
//     // );
//     res.sendStatus(204).json(item);
//   } catch (err) {
//     if (err instanceof ValidationError) {
//       // si son errores de validación, los devolvemos
//       let messages = '';
//       err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
//       res.status(400).json({ message: messages });
//     } else {
//       // si son errores desconocidos, los dejamos que los controle el middleware de errores
//       throw err;
//     }
//   }
// });

// router.delete("/api/pacientes/:id", auth.authenticateJWT, async (req, res) => {

//   const { rol } = res.locals.user;
//   if (rol !== "admin") {
//     return res.status(403).json({ message: "usuario no autorizado!" });
//   }
//   // #swagger.tags = ['Articulos']
//   // #swagger.summary = 'elimina un Articulo'
//   // #swagger.parameters['id'] = { description: 'identificador del Articulo..' }

//   let bajaFisica = true;

//   if (bajaFisica) {
//     // baja fisica
//     let filasBorradas = await db.pacientes.destroy({
//       where: { IdPaciente: req.params.id },
//     });
//     if (filasBorradas == 1) {
//       res.json({ status: "ok" });
//     }
//     else res.sendStatus(404);
//   } else {
//     res.sendStatus(404);
//     res.json({ message: "No se permite la baja lógica" });
//     // baja lógica
//     /*
//     try {
//       let data = await db.sequelize.query(
//         "UPDATE pacientes SET Activo = case when Activo = 1 then 0 else 1 end WHERE IdPaciente = :IdPaciente",
//         {
//           replacements: { IdPaciente: +req.params.id },
//         }
//       );
//       res.sendStatus(200);
//     } catch (err) {
//       if (err instanceof ValidationError) {
//         // si son errores de validación, los devolvemos
//         const messages = err.errors.map((x) => x.message);
//         res.status(400).json(messages);
//       } else {
//         // si son errores desconocidos, los dejamos que los controle el middleware de errores
//         throw err;
//       }
//     }
//   }
// });
// */
//   }
// });
// module.exports = router;