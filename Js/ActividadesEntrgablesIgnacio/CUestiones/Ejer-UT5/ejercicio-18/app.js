/*
  En este ejercicio NO se puede usar la propiedad style: el aspecto se cambia solo con clases.

  a) Añade la clase "caro" a las filas cuyo precio sea mayor que 100.
  b) Añade o quita la clase "agotado" según el stock sea 0 o no,
     usando classList.toggle(clase, condicion).
  c) Muestra en el párrafo #resumen cuántos productos son caros.
*/

// Tu código
// a)
const rows = document.querySelectorAll("#table tbody tr");
let caros = 0;

rows.forEach((row) => {
  const precio = parseFloat(row.cells[1].textContent);
  if (precio > 100) {
    row.classList.add("caro");
    caros++;
  }
});

// b)
rows.forEach((row) => {
  const stock = parseInt(row.cells[2].textContent);
  row.classList.toggle("agotado", stock === 0);
});

// c)
document.getElementById("resumen").textContent = `Productos caros: ${caros}`;
//===============================================================================================
//CORRECIÓN:

//let tabla = document.getElementById("productos");
//let filas = tabla.rows;
//let caros;
//let resumen = document-getElementById("resumen");

//for (let i = 0; < filas.length; i++){
//if(parseInt(filas[i].cells[1].textContent) > 100)
//filas[i].classList.add("caro");
//if(parseInt(filas[i].cells[2].textContent) === 0)
//filas[i].classList.add("agotado");
//else
//filas[i].classList.remove("agotado");
//}
