// configurar ORM sequelize
const { Sequelize, DataTypes } = require("sequelize");
//const sequelize = new Sequelize("sqlite:" + process.env.base );
const sequelize = new Sequelize("sqlite:" + "./.data/clinica.db");

// definicion del modelo de datos
const pacientes = sequelize.define(
  "pacientes",
  {
    IdPaciente: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      references: {
        model: 'usuarios',
        key: 'IdUsuario'        
      }
    },
    NumDoc: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          args: true,
          msg: "DNI es requerido",
        }
      }
    },
    Nombre: {
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [2, 30],
          msg: "Nombre debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Apellido: {
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Apellido es requerido",
        },
        len: {
          args: [2, 30],
          msg: "Apellido debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Mail: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Email es requerido",
        },
        isEmail: {
          args: true,
          msg: "Debe ser un email válido",
        },
      },
    },
    FechaNac: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          args: true,
          msg: "Fecha Nacimiento es requerido",
        }
      }
    },
    Provincia: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'provincias',
        key: 'IdProvincia'        
      }
    },
    Direcc:{
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Dirección es requerido",
        },
        len: {
          args: [10, 50],
          msg: "Dirección debe ser tipo caracteres, entre 10 y 50 de longitud",
        },
      },
    },
  },
  {
    timestamps: false,
  }
);

const usuarios = sequelize.define(
  "usuarios",
  {
    IdUsuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Nombre: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [5, 30],
          msg: "Nombre debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Clave: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Clave es requerido",
        },
        len: {
          args: [2, 10],
          msg: "Clave debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Rol: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Rol es requerido",
        },
        len: {
          args: [5, 30],
          msg: "Rol debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Idp: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'pacientes',
        key: 'IdPaciente'
      }
    },
    Idm: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'medicos',
        key: 'Matricula'
      }
    },
  },
  {
    timestamps: false,
  }
);


const provincias = sequelize.define(
  "provincias",
  {
    IdProvincia: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    }, 
    Nombre: {
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [5, 30],
          msg: "Nombre debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
  }
)

const medicos = sequelize.define(
  "medicos",
  {
    Matricula: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    NumDoc: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          args: true,
          msg: "DNI es requerido",
        }
      }
    },
    Nombre: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [2, 30],
          msg: "Nombre debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Apellido: {
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Apellido es requerido",
        },
        len: {
          args: [2, 30],
          msg: "Apellido debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },
    Especialidad:{
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'especialidades',
        key: 'IdEspecialidad'        
      }
    },
  }
  ,{timestamps:false}
)

const especialidades = sequelize.define(
  "especialidades",
  {
    IdEspecialidad: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Nombre: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [5, 30],
          msg: "Nombre debe ser tipo caracteres, entre 5 y 30 de longitud",
        },
      },
    },  
  },
)

const tratamientos = sequelize.define(
  "tratamientos",
  {
    IdTratamiento: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Descripcion: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Descripción es requerido",
        },
        len: {
          args: [10, 150],
          msg: "Descripcion debe ser tipo caracteres, entre 30 y 150 de longitud",
        },
      },
    },
    Medico : {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'medicos',
        key: 'Matricula'
      }
    },
    Paciente : {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'pacientes',
        key: 'IdPaciente'
      }
    },
  }
  ,{timestamps:false}
)

const obra_social = sequelize.define(
  "obraSocial",
  {
    IdObraSocial: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Nombre: {
      type: DataTypes.STRING(10),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [2, 10],
          msg: "Nombre debe ser tipo caracteres, entre 2 y 10 de longitud",
        },
      },
    },
  },
)

const sucursales = sequelize.define(
  "sucursales", 
  {
    IdSucursal: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Nombre es requerido",
        },
        len: {
          args: [10, 50],
          msg: "Nombre debe ser tipo caracteres, entre 10 y 50 de longitud",
        },
      },
    },
    Provincia: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'provincias',
        key: 'IdProvincia'        
      }
    },
    Direcc:{
      // todo evitar que string autocomplete con espacios en blanco, debería ser varchar sin espacios
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Dirección es requerido",
        },
        len: {
          args: [10, 50],
          msg: "Dirección debe ser tipo caracteres, entre 10 y 50 de longitud",
        },
      },
    },
  },{timestamps:false}
)
const servicios = sequelize.define(
  "servicios",
  {
    IdServicio: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Descripcion: {
      type: DataTypes.STRING(40),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Descripción es requerido",
        },
        len: {
          args: [10, 40],
          msg: "Descripcion debe ser tipo caracteres, entre 10 y 40 de longitud",
        },
      },
    },
    NroTelefono: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          args: true,
          msg: "NroTelefono es requerido",
        }
      }
    },
    Horarios: {
      type: DataTypes.STRING(30),
      allowNull: false,
      validate: {
        notEmpty: {
          args: true,
          msg: "Horarios es requerido",
        },
        len: {
          args: [10, 30],
          msg: "Horarios debe ser tipo caracteres, entre 10 y 30 de longitud",
        },
      },
    },
  }
)

//paciente con provincia
pacientes.belongsTo(provincias, { foreignKey: 'Provincia' });
provincias.hasMany(pacientes, { foreignKey: 'Provincia' });

//tratamiento con medico
//tratamiento con paciente
tratamientos.belongsTo(medicos, { foreignKey: 'Medico' });
tratamientos.belongsTo(pacientes, { foreignKey: 'Paciente' });

//sucursal con provincia
sucursales.belongsTo(provincias, { foreignKey: 'Provincia' });
provincias.hasMany(sucursales, { foreignKey: 'Provincia' });
//medico con especialidad
medicos.belongsTo(especialidades, { foreignKey: 'Especialidad' });
especialidades.hasMany(medicos, { foreignKey: 'Especialidad' });
//usuario con paciente
//usuario con medico
usuarios.belongsTo(pacientes, { foreignKey: 'Idp' });
usuarios.belongsTo(medicos, { foreignKey: 'Idm' });


module.exports = {
  sequelize,
  pacientes,
  provincias,
  medicos,
  especialidades,
  tratamientos,
  obra_social,
  sucursales,
  servicios,
  usuarios,
};