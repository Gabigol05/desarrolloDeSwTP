const db = require("aa-sqlite");

async function CrearBaseSiNoExiste() {

    await db.open("./.data/clinica.db");

    let existe = false;
    let res = null;

    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'usuarios'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
        "CREATE table usuarios( IdUsuario INTEGER PRIMARY KEY AUTOINCREMENT, Nombre text NOT NULL UNIQUE, Clave text NOT NULL, Rol text NOT NULL);"
        );
        console.log("tabla usuarios creada!");
        // Insertar datos en la tabla de usuarios
        await db.run(`
            INSERT INTO usuarios (Nombre, Clave, Rol) VALUES
            ('recepcion@gmail.com', '123', 'admin'),
            ('juan@gmail.com', '123', 'paciente')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de usuarios:", err.message);
            } else {
                console.log("Datos insertados en la tabla de usuarios.");
            }
        });
    }
        
    existe = false;
    res = await db.get(
      "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'pacientes'",
      []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
      await db.run(
        "CREATE table pacientes( IdPaciente INTEGER PRIMARY KEY AUTOINCREMENT,NumDoc INTEGER NOT NULL, Nombre TEXT NOT NULL, Apellido TEXT NOT NULL, Mail TEXT NOT NULL, FechaNac TEXT NOT NULL, Provincia INTEGER NOT NULL, Direcc TEXT NOT NULL , FOREIGN KEY (Provincia) REFERENCES provincias(IdProvincia));"
      );
      console.log("tabla pacientes creada!");
      await db.run(`
        INSERT INTO pacientes (NumDoc, Nombre, Apellido, Mail, FechaNac, Provincia, Direcc) VALUES (45593522, 'Valentina', 'Reineri', 'valer@hotmail.com', '2004-05-03', 1, 'calle 123'), (44805968, 'Natalia', 'Rodriguez', 'natir@outlook.com', '2003-06-09', 2, 'callejon 858'), (45657296, 'Juan', 'schurrer', 'juan@gmail.com', '2003-10-03', 3, 'pasaje 123')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de pacientes:", err.message);
            } else {
                console.log("Datos insertados en la tabla de pacientes.");
            }
        }
      );
    }
    db.close();
};
    
CrearBaseSiNoExiste();

module.exports = CrearBaseSiNoExiste;

