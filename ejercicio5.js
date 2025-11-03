function gradosARadianes(grados) {
  const radianes = grados * (Math.PI / 180);
  console.log(`${grados}° son ${radianes.toFixed(4)} radianes`);
  console.log(`Seno: ${Math.sin(radianes).toFixed(4)}`);
  console.log(`Coseno: ${Math.cos(radianes).toFixed(4)}`);
}

function radianesAGrados(radianes) {
  const grados = radianes * (180 / Math.PI);
  console.log(`${radianes.toFixed(4)} radianes son ${grados.toFixed(4)}°`);
}

console.log(gradosARadianes(90));
console.log(radianesAGrados(Math.PI / 2));