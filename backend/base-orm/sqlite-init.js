const db = require("aa-sqlite");

async function CrearBaseSiNoExiste() {

    await db.open("./.data/clinica.db");

    //tabla pacientes
    let existe = false;
    let res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'pacientes'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE TABLE pacientes (IdPaciente INTEGER PRIMARY KEY AUTOINCREMENT, NumDoc INTEGER NOT NULL, Nombre TEXT NOT NULL, Apellido TEXT NOT NULL, Mail TEXT NOT NULL,FechaNac TEXT NOT NULL, Provincia INTEGER NOT NULL, Direcc TEXT NOT NULL, FOREIGN KEY (Provincia) REFERENCES provincias(IdProvincia));"
        );
        console.log("tabla pacientes creada!");
        await db.run(`
        INSERT INTO pacientes (NumDoc, Nombre, Apellido, Mail, FechaNac, Provincia, Direcc) VALUES ( 45593522, 'Valentina', 'Reineri', 'valer@hotmail.com', '2004-05-03', 1, 'calle 123'), (44805968, 'Natalia', 'Rodriguez', 'natir@outlook.com', '2003-06-09', 2, 'callejon 858'), (45657296, 'Juan', 'schurrer', 'juan@gmail.com', '2003-10-03', 3, 'pasaje 123')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de pacientes:", err.message);
            } else {
                console.log("Datos insertados en la tabla de pacientes.");
            }
        }
        ); console.log("se insertaron pacientes!");
    }


    //tabla provincias
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'provincias'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table provincias( IdProvincia INTEGER PRIMARY KEY AUTOINCREMENT, Nombre TEXT NOT NULL);"
        );
        console.log("tabla provincias creada!");
        await db.run(`
        INSERT INTO provincias (IdProvincia, Nombre) VALUES (1, 'Córdoba'),(2, 'Santa Fe'),(3, 'Tucuman')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de provincias:", err.message);
            } else {
                console.log("Datos insertados en la tabla de provincias.");
            }
        }
        );
    }
    //tabla medicos
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'medicos'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table medicos( Matricula INTEGER PRIMARY KEY AUTOINCREMENT, NumDoc INTEGER NOT NULL, Nombre TEXT NOT NULL, Apellido TEXT NOT NULL, Especialidad INTEGER NOT NULL, FOREIGN KEY (Especialidad) REFERENCES especialidades(IdEspecialidad));"
        );
        console.log("tabla medicos creada!");
        await db.run(`
        INSERT INTO medicos (NumDoc,Nombre,Apellido,Especialidad) VALUES (45589522, 'Tobias', 'Reineri', 1),(45529222, 'Gabriel', 'Cerutti', 2),
      (20389522, 'Martina', 'Barrios', 3)`,
            (err) => {
                if (err) {
                    console.error("Error al insertar datos en la tabla de medicos:", err.message);
                } else {
                    console.log("Datos insertados en la tabla de medicos.");
                }
            }
        );console.log("se insertaron medicos!");
    }

    // tabla usuarios
existe = false;
res = await db.get(
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'usuarios'",
    []
);
if (res.contar > 0) existe = true;
if (!existe) {
    await db.run(
        "CREATE table usuarios( IdUsuario INTEGER PRIMARY KEY AUTOINCREMENT, Nombre text NOT NULL UNIQUE, Clave text NOT NULL, Rol text NOT NULL, Idp INTEGER NULL, Idm INTEGER NULL, FOREIGN KEY (Idm) REFERENCES medicos(Matricula), FOREIGN KEY (Idp) REFERENCES pacientes(IdPaciente));"
    );
    console.log("tabla usuarios creada!");
    // Insertar datos en la tabla de usuarios
    await db.run(`
        INSERT INTO usuarios (Nombre, Clave, Rol, Idm, Idp) VALUES
            ('juan@gmail.com', '123', 'paciente', NULL, 1),
            ('recepcion@gmail.com', '123', 'admin', 1, NULL)
    `, (err) => {
        if (err) {
            console.error("Error al insertar datos en la tabla de usuarios:", err.message);
        } else {
            console.log("Datos insertados en la tabla de usuarios.");
        }
    });
    console.log("se insertaron usuarios!");
}

    //tabla especialidades
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'especialidades'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table especialidades( IdEspecialidad INTEGER PRIMARY KEY AUTOINCREMENT, Nombre TEXT NOT NULL);"
        );
        console.log("tabla especialidades creada!");
        await db.run(`
            INSERT INTO especialidades (IdEspecialidad, Nombre) VALUES (1, 'Pediatría'),(2, 'Ginecología'),(3, 'Otorrinolaringología')
            `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de especialidades:", err.message);
            } else {
                console.log("Datos insertados en la tabla de especialidades.");
            }
        }
        );
    }

    //tabla tratamientos
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'tratamientos'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table tratamientos( IdTratamiento INTEGER PRIMARY KEY AUTOINCREMENT, Descripcion TEXT NOT NULL, Medico INTEGER NOT NULL, Paciente INTEGER NOT NULL , FOREIGN KEY (Medico) REFERENCES Medicos(Matricula), FOREIGN KEY (Paciente) REFERENCES pacientes(IdPaciente));"
        );
        console.log("tabla tratamientos creada!");
        await db.run(`
        INSERT INTO tratamientos (Descripcion,Medico,Paciente) VALUES ('tratamiento1', 1, 1),('tratamiento2', 2, 1),('tratamiento3', 3, 2),('tratamiento4', 1, 3),('tratamiento5', 2, 3),('tratamiento6', 3, 3)
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de tratameintos:", err.message);
            } else {
                console.log("Datos insertados en la tabla de tratamientos.");
            }
        }
        );
    }

    //tabla obra social
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'obraSocial'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table obraSocial( IdObraSocial INTEGER PRIMARY KEY AUTOINCREMENT, Nombre TEXT NOT NULL);"
        );
        console.log("tabla obra sociales creada!");
        await db.run(`
            INSERT INTO obraSocial (Nombre) VALUES ('ASPURC'),('APROSS'),('OSDE')
            `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de obra social:", err.message);
            } else {
                console.log("Datos insertados en la tabla de obra social.");
            }
        }
        );
    }

    //tabla sucursales
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'sucursales'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table sucursales( IdSucursal INTEGER PRIMARY KEY AUTOINCREMENT, Nombre TEXT NOT NULL, Provincia INTEGER NOT NULL, Direcc TEXT NOT NULL, FOREIGN KEY (Provincia) REFERENCES provincias(IdProvincia));"
        );
        console.log("tabla sucursales creada!");
        await db.run(`
            INSERT INTO sucursales (IdSucursal, Nombre,Provincia,Direcc) VALUES (1, 'Clinica del Sol', 1, 'calle 453'),(2, 'Hospital Italiano', 2, 'callejon 912'),(3, 'Sanatorio Allende', 3, 'pasaje 465')
            `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla sucursales:", err.message);
            } else {
                console.log("Datos insertados en la tabla de sucursales.");
            }
        }
        );
    }

    //tabla servicios
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'servicios'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table servicios( IdServicio INTEGER PRIMARY KEY AUTOINCREMENT, Descripcion TEXT NOT NULL, NroTelefono INTEGER NOT NULL, Horarios text NOT NULL);"
        );
        console.log("tabla servicios creada!");
        await db.run(`
            INSERT INTO servicios (IdServicio, Descripcion,NroTelefono,Horarios) VALUES (1, 'Ambulancia', 3511234567, '24hs'),(2, 'Laboratorio de analisis', 3514234567, '8hs a 12hs'),(3, 'Diagnóstico por imágenes', 3587234567, '8hs a 18hs'),(4, 'Rehabilitación', 3511234567, '8hs a 18hs')
            `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla servicios:", err.message);
            } else {
                console.log("Datos insertados en la tabla de servicios.");
            }
        }
        );
    }


    db.close();
};

CrearBaseSiNoExiste();

module.exports = CrearBaseSiNoExiste;