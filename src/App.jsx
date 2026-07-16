import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [superheroes, setSuperheroes] = useState([]);

  const nombreInvalido = nombre.length > 0 && nombre.length < 4;

  const apellidoInvalido =
    apellido.length > 0 && apellido.length < 4;

  const correoInvalido =
    correo.length > 0 && correo.length < 10;

  const contrasenaCorta =
    contrasena.length > 0 && contrasena.length < 12;

  const contrasenasDiferentes =
    confirmarContrasena.length > 0 &&
    contrasena !== confirmarContrasena;

  const formularioValido =
    nombre.length >= 4 &&
    apellido.length >= 4 &&
    correo.length >= 10 &&
    contrasena.length >= 12 &&
    contrasena === confirmarContrasena;

  const crearSuperheroe = (evento) => {
    evento.preventDefault();

    if (!formularioValido) {
      return;
    }

    const nuevoSuperheroe = {
      id: Date.now(),
      nombre,
      apellido,
      correo,
    };

    setSuperheroes([...superheroes, nuevoSuperheroe]);

    setNombre("");
    setApellido("");
    setCorreo("");
    setContrasena("");
    setConfirmarContrasena("");
  };

  return (
    <main className="app">
      <h1>
        {superheroes.length === 0
          ? "Bienvenido a la Liga de Superhéroes"
          : "¡Nuevos superhéroes se han unido a la liga!"}
      </h1>

      <section className="formulario-container">
        <h2>Registro de Superhéroes</h2>

        <form onSubmit={crearSuperheroe}>
          <div className="campo">
            <label htmlFor="nombre">Nombre:</label>

            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
            />

            {nombreInvalido && (
              <p className="error">
                El nombre debe tener al menos 4 caracteres.
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="apellido">Apellido:</label>

            <input
              id="apellido"
              type="text"
              value={apellido}
              onChange={(evento) => setApellido(evento.target.value)}
            />

            {apellidoInvalido && (
              <p className="error">
                El apellido debe tener al menos 4 caracteres.
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="correo">Correo electrónico:</label>

            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(evento) => setCorreo(evento.target.value)}
            />

            {correoInvalido && (
              <p className="error">
                El correo electrónico es demasiado corto.
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="contrasena">Contraseña:</label>

            <input
              id="contrasena"
              type="password"
              value={contrasena}
              onChange={(evento) =>
                setContrasena(evento.target.value)
              }
            />

            {contrasenaCorta && (
              <p className="error">
                La contraseña debe tener al menos 12 caracteres.
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="confirmarContrasena">
              Confirmar contraseña:
            </label>

            <input
              id="confirmarContrasena"
              type="password"
              value={confirmarContrasena}
              onChange={(evento) =>
                setConfirmarContrasena(evento.target.value)
              }
            />

            {contrasenasDiferentes && (
              <p className="error">
                Las contraseñas no coinciden.
              </p>
            )}
          </div>

          <button type="submit">
            Crear Superhéroe
          </button>
        </form>
      </section>

      {superheroes.length > 0 && (
        <section className="lista-superheroes">
          <h2>Superhéroes registrados</h2>

          <div className="tarjetas">
            {superheroes.map((superheroe) => (
              <article
                className="tarjeta-superheroe"
                key={superheroe.id}
              >
                <h3>
                  {superheroe.nombre} {superheroe.apellido}
                </h3>

                <p>{superheroe.correo}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default App;