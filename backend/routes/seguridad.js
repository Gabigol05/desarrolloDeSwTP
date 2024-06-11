const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../seguridad/auth");
const db = require("../base-orm/sequelize-init");
const { Op } = require("sequelize");

let refreshTokens = [];

router.post("/api/login", async (req, res) => {
  const { usuario, clave } = req.body;

  // Buscar usuario en la base de datos
  let user = await db.usuarios.findOne({
    where: {
      Nombre: usuario,
      Clave: clave,
    },
  });

  if (user) {
    // Generate an access token
    const accessToken = jwt.sign(
      { usuario: user.Nombre, rol: user.Rol, idp: user.Idp, idm: user.Idm, idu: user.IdUsuario},
      auth.accessTokenSecret,
      { expiresIn: "60m" }
    );

    // Generate a refresh token
    const refreshToken = jwt.sign(
      { usuario: user.Nombre, rol: user.Rol, idp: user.Idp, idm: user.Idm },
      auth.refreshTokenSecret
    );

    refreshTokens.push(refreshToken);

    res.json({
      accessToken,
      refreshToken,
      message: "Bienvenido " + user.Nombre + "!",
    });
  } else {
    res.json({ message: "usuario or clave incorrecto" });
  }
});

router.post("/api/logout", (req, res) => {
  const { token } = req.body;
  let message = "Logout inválido!";

  if (refreshTokens.includes(token)) {
    message = "Usuario deslogueado correctamente!";
    refreshTokens = refreshTokens.filter((t) => t !== token);
  }

  res.json({ message });
});

router.post("/api/token", (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.sendStatus(401);
  }

  if (!refreshTokens.includes(refreshToken)) {
    return res.sendStatus(403);
  }

  jwt.verify(refreshToken, auth.refreshTokenSecret, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }

    const accessToken = jwt.sign(
      { usuario: user.usuario, rol: user.rol, idp: user.idp, idm: user.idm },
      auth.accessTokenSecret,
      { expiresIn: "20m" }
    );

    res.json({
      accessToken,
    });
  });
});

module.exports = router;
