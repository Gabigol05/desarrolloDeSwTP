const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");

router.get("/api/obraSocial", async (req, res) => {
    try { 
      const { count, rows } = await db.obraSocials.findAndCountAll({
        attributes: [
          "IdObraSocial",
          "Nombre",
        ],
        order: [["IdObraSocial", "ASC"]],
      });
    
      return res.json({ Items: rows, RegistrosTotal: count });  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las obras sociales' });
  }
});

module.exports = router;

