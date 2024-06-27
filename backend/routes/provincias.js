const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");

router.get("/api/provincias", async (req, res) => {
    try { 
      const { count, rows } = await db.provincias.findAndCountAll({
        attributes: [
          "IdProvincia",
          "Nombre",
        ],
        order: [["Nombre", "ASC"]],
      });
    
      return res.json({ Items: rows, RegistrosTotal: count });  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las provincias' });
  }
});

module.exports = router;