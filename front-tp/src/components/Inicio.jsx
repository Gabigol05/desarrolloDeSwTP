import React from 'react';     //necesaria en stackblitz 
import { Link } from 'react-router-dom';
function Inicio() {
  return (
    <div className="mt-4 p-5 rounded" style={{ backgroundColor: "lightgray" }}>
      <h1>Clinica Desarollo SW Edition</h1>
      <p>Clinica abierta a todo publico</p>
      <p>
        Backend: NodeJs, Express , WebApiRest, Swagger, Sequelize, Sqlite
        múltiples capas en Javascript/Typescript.
      </p>
      <p>
        Frontend: Single Page Application, HTML, CSS, Bootstrap, NodeJs,
        Javascript y React.
      </p>
      <Link to="/" className="btn btn-lg btn-primary">
          <i className="fa fa-search"> </i> a
    </Link>
      

    </div>
  );
}
export { Inicio };
