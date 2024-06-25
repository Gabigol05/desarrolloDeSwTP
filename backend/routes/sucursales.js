const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");
const auth = require("../seguridad/auth");

router.get("/api/sucursales", auth.authenticateJWT, async function (req, res, next) {

  let where = {};
  if (req.query.Nombre != undefined && req.query.Nombre !== "") {
    where.Nombre = {
      [Op.like]: "%" + req.query.Nombre + "%",
    };
  }
  //revisar
  if (req.query.Activo != undefined && req.query.Activo !== "") {
    // true o false en el modelo, en base de datos es 1 o 0
    // convertir el string a booleano
    where.Activo = req.query.Activo === "true";
  }
  const Pagina = req.query.Pagina ?? 1;
  const TamañoPagina = 10;
  const { count, rows } = await db.sucursales.findAndCountAll({
    include: {
        model: db.provincias,
        attributes: ["Nombre"], // Solo incluir el nombre de la provincia
      },
    attributes: [
      "IdSucursal",
      "Nombre",
      "Direcc",
    ],
    order: [["Nombre", "ASC"]],
    where,
    offset: (Pagina - 1) * TamañoPagina,
    limit: TamañoPagina,
  });

  const formattedRows = rows.map(sucursal => ({
    IdSucursal: sucursal.IdSucursal,
    Nombre: sucursal.Nombre,
    Direcc: sucursal.Direcc,
    Provincia: sucursal.provincia ? sucursal.provincia.Nombre : "" // Obtener el nombre de la provincia
  }));

  return res.json({ Items: formattedRows, RegistrosTotal: count })
});


/*
router.get("/api/medicos/:Nombre",auth.authenticateJWT, async function (req, res, next) {
  
  let {count, rows} = await db.medicos.findAll({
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
    where: { Nombre: req.params.Nombre },
  });
  if (rows) {
    const formattedRows = rows.map(medico => ({
      Matricula: medico.Matricula,
      NumDoc: medico.NumDoc,
      Nombre: medico.Nombre,
      Apellido: medico.Apellido,
      Especialidad: medico.especialidade ? medico.especialidade.Nombre : "" // Obtener el nombre de la especialidad
    }));
    return res.json({ Items: formattedRows, RegistrosTotal: count });
  } else {
    // Manejar el caso donde rows es undefined
    return res.json({ Items: [], RegistrosTotal: 0 });
  }
});

*/

router.get("/api/sucursales/:IdSucursal", auth.authenticateJWT, async function (req, res, next) {
  console.log(req.params.IdSucursal)
  let item = await db.sucursales.findOne({
    include: {
        model: db.provincias,
        attributes: ["Nombre"], // Solo incluir el nombre de la provincia
      },
    attributes: [
      "IdSucursal",
      "Nombre",
      "Direcc",
    ],
    where: { IdSucursal: req.params.IdSucursal },
  });
  if (item) {
    //necesito que me devuelva el nombre de la provincia
    const formattedRows = {
      IdSucursal: item.IdSucursal,
      Nombre: item.Nombre,
      Direcc: item.Direcc,
      Provincia: item.provincia ? item.provincia.Nombre : "" // Obtener el nombre de la provincia
    };

    
    return res.json(formattedRows);
  } else {
    return res.status(404).json({ message: "Sucursal no encontrada" });
  }
});



router.post("/api/sucursales/", auth.authenticateJWT, async (req, res) => {
  
    const { rol } = res.locals.user;
    if (rol !== "admin") {
      return res.status(403).json({ message: "usuario no autorizado!" });
    }
  
    try {
      let data = await db.sucursales.create({
        Nombre: req.body.Nombre,
        Direcc: req.body.Direcc,
        Provincia: req.body.Provincia,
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
  

router.put("/api/sucursales/:IdSucursal", auth.authenticateJWT, async (req, res) => {
    
      const { rol } = res.locals.user;
      if (rol !== "admin") {
        return res.status(403).json({ message: "usuario no autorizado!" });
      }
    
      try {
        let item = await db.sucursales.findOne({
          attributes: [
            "IdSucursal",
            "Nombre",
            "Direcc",
            "Provincia",
          ],
          where: { IdSucursal: req.params.IdSucursal },
        });
        if (!item) {
          res.status(404).json({ message: "Sucursal no encontrada" });
          return;
        }
        item.Nombre = req.body.Nombre;
        item.Direcc = req.body.Direcc;
        item.Provincia = req.body.Provincia;
        await item.save();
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



router.delete("/api/sucursales/:IdSucursal", auth.authenticateJWT, async (req, res) => {
      
        const { rol } = res.locals.user;
        if (rol !== "admin") {
          return res.status(403).json({ message: "usuario no autorizado!" });
        }
      
        let bajaFisica = true;
      
        if (bajaFisica) {
          // baja fisica
          let filasBorradas = await db.sucursales.destroy({
            where: { IdSucursal: req.params.IdSucursal },
          });
          if (filasBorradas == 1) res.sendStatus(200);
          else res.sendStatus(404);
        } else {
          // baja lógica
          
          try {
            let data = await db.sequelize.query(
              "UPDATE sucursales SET Activo = case when Activo = 1 then 0 else 1 end WHERE IdSucursal = :IdSucursal",
              {
                replacements: { IdSucursal: +req.params.IdSucursal },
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


module.exports = router;