// acceder a la base usando aa-sqlite
const db = require("aa-sqlite");

async function CrearBaseSiNoExiste() {
  // abrir base, si no existe el archivo/base lo crea
  await db.open("./.data/clinica.db");
  //await db.open(process.env.base);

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
    await db.run(
      "insert into usuarios values	(1,'recepcion@gmail.com','123','admin'),(2,'juan@gmail.com','123','paciente');"
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'pacientes'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table pacientes( 
              IdPaciente INTEGER PRIMARY KEY AUTOINCREMENT
            , NumDoc INTEGER NOT NULL
            , Nombre text NOT NULL
            , Apellido text NOT NULL
            , Mail text NOT NULL
            , FechaNac text NOT NULL
            , FOREIGN KEY (IdProvincia) REFERENCES Provincia(IdProvincia)
            , Direccion text NOT NULL
            );`
    );
    console.log("tabla pacientes creada!");

    await db.run(
      `insert into pacientes values
      (1, 45593522, 'Valentina', 'Reineri', 'valer@hotmail.com', '2004-05-03', 1, 'calle 123'),
      (2, 44805968, 'Natalia', 'Rodriguez', 'natir@outlook.com', '2003-06-09', 2, 'callejon 858'),
      (3, 45657296, 'Juan', 'schurrer', 'juan@gmail.com', '2003-10-03', 3, 'pasaje 123')
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'provincias'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table provincias( 
              IdProvinca INTEGER PRIMARY KEY AUTOINCREMENT
            , Nombre text NOT NULL
            );`
    );
    console.log("tabla provincias creada!");

    await db.run(
      `insert into provincias values
      (1, 'Córdoba'),
      (2, 'Santa Fe'),
      (3, 'Tucuman'),
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'medicos'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table medicos( 
              Matricula INTEGER PRIMARY KEY AUTOINCREMENT
            , NumDoc INTEGER NOT NULL
            , Nombre text NOT NULL
            , Apellido text NOT NULL
            , FOREIGN KEY (IdEspecialidad) REFERENCES Especialidades(IdEspecialidad)
            );`
    );
    console.log("tabla medicos creada!");

    await db.run(
      `insert into medicos values
      (234018, 45589522, 'Tobias', 'Reineri', 1),
      (192492, 45529222, 'Gabriel', 'Cerutti', 2),
      (128492, 20389522, 'Martina', 'Barrios', 3),
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'especialidades'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table especialidades( 
              IdEspecialidad INTEGER PRIMARY KEY AUTOINCREMENT
            , Nombre text NOT NULL
            );`
    );
    console.log("tabla especialidades creada!");

    await db.run(
      `insert into especialidades values
      (1, 'Pediatría'),
      (2, 'Ginecología'),
      (3, 'Otorrinolaringología'),
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'tratamientos'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table tratamientos( 
              IdTratamiento INTEGER PRIMARY KEY AUTOINCREMENT
            , Descripcion text NOT NULL
            , FOREIGN KEY (Matricula) REFERENCES medicos(Matricula)
            , FOREIGN KEY (IdPaciente) REFERENCES pacientes(IdPaciente)
            );`
    );
    console.log("tabla tratamientos creada!");

    await db.run(
      `insert into tratamientos values
      (1, 'Ibuprofeno 500 cada 8horas durante 10días', 234018, 1),
      (2, 'Paracetamol grip cada 6horas durante 7días', 192492, 2),
      (3, 'Frenaler Cort cada 12horas durante 15días', 128492, 3),
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'obraSocial'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table obraSocial( 
              IdObraSocial INTEGER PRIMARY KEY AUTOINCREMENT
            , Nombre text NOT NULL
            );`
    );
    console.log("tabla obra social creada!");

    await db.run(
      `insert into obraSocial values
      (1, 'ASPURC'),
      (2, 'APROSS'),
      (3, 'OSDE'),
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'sucursales'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table sucursales( 
              IdSucursal INTEGER PRIMARY KEY AUTOINCREMENT
            , Nombre text NOT NULL
            , FOREIGN KEY (IdProvincia) REFERENCES provincias(IdProvincia)
            , Direcc text NOT NULL
            );`
    );
    console.log("tabla sucursales creada!");

    await db.run(
      `insert into sucursales values
      (1, 'Clinica del Sol', 1, 'calle 453'),
      (2, 'Hospital Italiano', 2, 'callejon 912'),
      (3, 'Sanatorio Allende', 3, 'pasaje 465')
      ;`
    );
  }

  existe = false;
  sql =
    "SELECT count(*) as contar FROM sqlite_schema WHERE type = 'table' and name= 'servicios'";
  res = await db.get(sql, []);
  if (res.contar > 0) existe = true;
  if (!existe) {
    await db.run(
      `CREATE table servicios( 
              IdServicio INTEGER PRIMARY KEY AUTOINCREMENT
            , Descripcion text NOT NULL
            , NroTelefono INTEGER NOT NULL
            , Horarios text NOT NULL
            );`
    );
    console.log("tabla servicios creada!");

    await db.run(
      `insert into servicios values
      (1, 'Ambulancia', 3511234567, '24hs'),
      (2, 'Laboratorio de analisis', 3514234567, '8hs a 12hs'),
      (3, 'Diagnóstico por imágenes', 3587234567, '8hs a 18hs'),
      (4, 'Rehabilitación', 3511234567, '8hs a 18hs')
      ;`
    );
  }

  // cerrar la base
  db.close();
}

CrearBaseSiNoExiste();

module.exports =  CrearBaseSiNoExiste;

