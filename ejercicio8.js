function normalizarCalificaciones(calificaciones) {
  const maximo = Math.max(...calificaciones);
  const normalizadas = calificaciones.map(nota => (nota / maximo).toFixed(2)); 

  console.log("Calificaciones originales:", calificaciones);
  console.log("Calificaciones normalizadas:", normalizadas);
}

normalizarCalificaciones([10, 15, 20, 18]);