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
            "CREATE TABLE pacientes (IdPaciente INTEGER PRIMARY KEY AUTOINCREMENT, NumDoc INTEGER NOT NULL, Nombre TEXT NOT NULL, Apellido TEXT NOT NULL, Mail TEXT NOT NULL,FechaNac TEXT NOT NULL, Provincia INTEGER NOT NULL, Direcc TEXT NOT NULL, FOREIGN KEY (Provincia) REFERENCES provincias(IdProvincia) ON DELETE SET NULL);"
        );
        console.log("tabla pacientes creada!");
        await db.run(`
        INSERT INTO pacientes (NumDoc, Nombre, Apellido, Mail, FechaNac, Provincia, Direcc) VALUES ( 45593522, 'Valentina', 'Reineri', 'valer@hotmail.com', '2004-05-03', 1, 'Rondeau 50'), (44805968, 'Natalia', 'Rodriguez', 'natir@outlook.com', '2003-06-09', 2, 'Reconquista 324'), (45657296, 'Juan', 'Chiapero', 'juan@gmail.com', '2003-10-03', 3, 'Bariloche 934'),
         (23894678, 'Aurelia', 'Gomez', 'agomez@hotmail.com', '1972-09-24', 4, 'Buenos Aires 456'), (37192848, 'Ignacio', 'Cabrera', 'nachoc@outlook.com', '2000-10-20', 5, 'San Lorenzo 948'), ( 43785698, 'Juliana', 'Ramirez', 'ramirezju@hotmail.com', '2002-05-03', 6, 'San Juan 50'), 
         ( 33984578, 'Tobias', 'Pereira', 'tobipe@gmail.com', '1996-11-23', 7, 'Av. Velez Sarsfield 504'), ( 45238922, 'Joaquin', 'Alvarez', 'joacoal@hotmail.com', '2004-06-29', 9, 'San Martin 234'), ( 27345782, 'Valeria', 'Chavez', 'chavezval@outlook.com', '1980-05-21', 8, 'Julian Aguirre 50'), ( 34785609, 'Claudia', 'Flores', 'clauflo@gmail.com', '1980-05-21', 10, 'San Antonio 566')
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
        INSERT INTO provincias (IdProvincia, Nombre) VALUES (1, 'Córdoba'),(2, 'Santa Fe'),(3, 'Tucuman'), (4, 'San Juan'), (5, 'Buenos Aires'), 
        (6, 'Salta'), (7, 'La Pampa'), (8, 'San Luis'), (9, 'Chaco'), (10, 'Misiones')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de provincias:", err.message);
            } else {
                console.log("Datos insertados en la tabla de provincias.");
            }
        }
        );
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
            INSERT INTO especialidades (IdEspecialidad, Nombre) VALUES (1, 'Pediatría'),(2, 'Ginecología'),(3, 'Otorrinolaringología'), (4, 'Cardiología'), (5, 'Oftalmología'), 
            (6, 'Psiquiatría'), (7, 'Neurología'), (8, 'Dermatología'), (9, 'Urología'), (10, 'Endocrinología')
            `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de especialidades:", err.message);
            } else {
                console.log("Datos insertados en la tabla de especialidades.");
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
        INSERT INTO medicos (NumDoc,Nombre,Apellido,Especialidad) VALUES (45589522, 'Tobias', 'Reineri', 1),(45529222, 'Gabriel', 'Cerutti', 2),(20389522, 'Martina', 'Barrios', 3), (45593521, 'Juana', 'Viale', 3), (45593523, 'Ignacio','Torres', 4), (45593524, 'Miguel', 'Alonso', 5), 
        (45593525, 'Claudio', 'Mollea', 6), (45593526, 'Rosana', 'Fontanilla', 7),  (45593527, 'Delia', 'Cugno', 8), (45593528, 'Guillermo', 'Añelis', 9), (45593529, 'Gustavo','Rodriguez', 9),(45593508, 'Martin', 'Alvarez', 10)`,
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
        "CREATE table usuarios( IdUsuario INTEGER PRIMARY KEY AUTOINCREMENT, Nombre text NOT NULL UNIQUE, Clave text NOT NULL, Rol text NOT NULL, Idp INTEGER NULL, Idm INTEGER NULL, FOREIGN KEY (Idm) REFERENCES medicos(Matricula) ON DELETE CASCADE, FOREIGN KEY (Idp) REFERENCES pacientes(IdPaciente) ON DELETE CASCADE);"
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



    //tabla tratamientos
    existe = false;
    res = await db.get(
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'tratamientos'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table tratamientos( IdTratamiento INTEGER PRIMARY KEY AUTOINCREMENT, Descripcion TEXT NOT NULL, Medico INTEGER NOT NULL, Paciente INTEGER NOT NULL , FOREIGN KEY (Medico) REFERENCES Medicos(Matricula) ON DELETE CASCADE, FOREIGN KEY (Paciente) REFERENCES pacientes(IdPaciente) ON DELETE CASCADE);"
        );
        console.log("tabla tratamientos creada!");
        await db.run(`
        INSERT INTO tratamientos (Descripcion,Medico,Paciente) VALUES ('Ibuprofeno 600 cada 8hs', 2, 1),('Paracetamol Grip uno por dia', 2, 2),('Amoxidal Duo', 3, 3),
        ('Frenaler Cort cada12hs', 8, 4),('Atorvastatina una por dia después de cenar ', 9, 5),('Metformina una cada 8hs',3,6),('Ibuprofeno 600 cada 8hs', 8,7),
        ('Paracetamol Grip uno por dia',6,8),('Frenaler Cort cada12hs',6,9),('Metformina una cada 8hs',2,10)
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
        "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'obraSocials'",
        []
    );
    if (res.contar > 0) existe = true;
    if (!existe) {
        await db.run(
            "CREATE table obraSocials( IdObraSocial INTEGER PRIMARY KEY AUTOINCREMENT, Nombre TEXT NOT NULL);"
        );
        console.log("tabla obra sociales creada!");
        await db.run(`
            INSERT INTO obraSocials (Nombre) VALUES ('ASPURC'), ('APROSS'), ('OSDE'), ('OSPI'), ('OSIC'), ('OSPM'), ('OSUT'), ('OSSACRA'), ('OSAM'), ('OSPACA')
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
            INSERT INTO sucursales (IdSucursal, Nombre,Provincia,Direcc) VALUES (1, 'Clinica del Sol', 1, 'Obispo Salguero 453'),(2, 'Hospital Italiano', 2, 'Obispo Trejo 912'),(3, 'Sanatorio Allende', 4, 'Obispo Oro 465'), 
            (4, 'Sanatorio Güemes', 5,'Chile 1676'), (5, 'Hospital Universitario Austral', 6,'Velez Sarfield'), (6, 'Clínica Bazterrica', 7,'Juan Domingo Peron 6788'), (7, 'Sanatorio Otamendi y Miroli', 8, 'Juan B. Justo 953'), 
            (8, 'Sanatorio de la Trinidad', 9,'Pje España 1298'), (9, 'Hospital Británico de Buenos Aires', 10,'Mariquita S. de Thompson 1236'), (10, 'Hospital de Clínicas José de San Martín', 10,'Almirante Brown 1290')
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