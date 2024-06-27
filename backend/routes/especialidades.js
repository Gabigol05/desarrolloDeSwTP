const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");

router.get("/api/especialidades", async (req, res) => {
    try { 
      const { count, rows } = await db.especialidades.findAndCountAll({
        attributes: [
          "IdEspecialidad",
          "Nombre",
        ],
        order: [["IdEspecialidad", "ASC"]],
      });
    
      return res.json({ Items: rows, RegistrosTotal: count });  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las especialidades' });
  }
});

module.exports = router;