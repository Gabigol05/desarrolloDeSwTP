const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, '../.data/clinica.db');

const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error("Error al abrir la base de datos:", err.message);
        throw err;
    }
    console.log(`Base de datos SQLite abierta en ${DB_PATH}`);
});

const CrearBaseSiNoExiste = () => {
    db.serialize(() => {
        // Crear la tabla de usuarios
        db.run(`
            CREATE TABLE IF NOT EXISTS usuarios (
                IdUsuario INTEGER PRIMARY KEY AUTOINCREMENT,
                Nombre TEXT NOT NULL UNIQUE,
                Clave TEXT NOT NULL,
                Rol TEXT NOT NULL
            )
        `);

        // Insertar datos en la tabla de usuarios
        db.run(`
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

        // Crear la tabla de pacientes
        db.run(`
            CREATE TABLE IF NOT EXISTS pacientes (
                IdPaciente INTEGER PRIMARY KEY AUTOINCREMENT,
                NumDoc INTEGER NOT NULL,
                Nombre TEXT NOT NULL,
                Apellido TEXT NOT NULL,
                Mail TEXT NOT NULL,
                FechaNac TEXT NOT NULL,
                IdProvincia INTEGER NOT NULL,
                Direccion TEXT NOT NULL,
                FOREIGN KEY (IdProvincia) REFERENCES provincias(IdProvincia)
            )
        `);

        // Insertar datos en la tabla de pacientes
        db.run(`
            INSERT INTO pacientes (NumDoc, Nombre, Apellido, Mail, FechaNac, IdProvincia, Direccion) VALUES
            (45593522, 'Valentina', 'Reineri', 'valer@hotmail.com', '2004-05-03', 1, 'calle 123'),
            (44805968, 'Natalia', 'Rodriguez', 'natir@outlook.com', '2003-06-09', 2, 'callejon 858'),
            (45657296, 'Juan', 'schurrer', 'juan@gmail.com', '2003-10-03', 3, 'pasaje 123')
        `, (err) => {
            if (err) {
                console.error("Error al insertar datos en la tabla de pacientes:", err.message);
            } else {
                console.log("Datos insertados en la tabla de pacientes.");
            }
        });

        // Crear más tablas y cargar datos según sea necesario
    });
};

CrearBaseSiNoExiste();

module.exports = db;
