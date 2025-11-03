function calcularDistancias(x1, y1, x2, y2) {
  
  const distanciaEntrePuntos = Math.sqrt(
    Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)
  );

  const distanciaP1Origen = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));

  const distanciaP2Origen = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));

  const sumaDistancias = distanciaP1Origen + distanciaP2Origen;

  console.log("Distancia entre los puntos: " + distanciaEntrePuntos);
  console.log("Distancia del punto 1 al origen: " + distanciaP1Origen);
  console.log("Distancia del punto 2 al origen: " + distanciaP2Origen);
  console.log("Suma de distancias al origen: " + sumaDistancias);
}

calcularDistancias(3, 4, 6, 8);