const express = require("express");
const router = express.Router();
const db = require("../base-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");

router.get("/api/servicios", async (req, res) => {
    try { 
      const { count, rows } = await db.servicios.findAndCountAll({
        attributes: [
          "IdServicio",
          "Descripcion",
          "NroTelefono",
          "Horarios"
        ],
        order: [["Descripcion", "ASC"]],
      });
    
      return res.json({ Items: rows, RegistrosTotal: count });  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los servicios' });
  }
});

module.exports = router;