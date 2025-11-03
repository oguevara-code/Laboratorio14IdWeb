function generarContrasenaNumerica() {
  let contrasena = "";

  for (let i = 0; i < 6; i++) {

    const digito = Math.floor(Math.random() * 10);
    contrasena += digito;
  }

  console.log("Contraseña generada:", contrasena);
}

generarContrasenaNumerica();