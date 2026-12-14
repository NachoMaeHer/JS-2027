const DATOS_FORMULARIO =
  '{"campos": [{"label": "Código ciclo","id": "codCiclo","name": "codCiclo","obligatorio": true}, {"label": "Descripción ciclo","id": "desCiclo","name": "desCiclo","obligatorio": true},{"label": "Observaciones","id": "observaciones","name": "observaciones","obligatorio": false}]}';
// 1. Convertir el string JSON en un objeto manejable
const datos = JSON.parse(DATOS_FORMULARIO);

// 2. Seleccionar el formulario y el botón de validar
const formulario = document.getElementById("formulario");
const botonValidar = document.getElementById("validar");

// 3. Recorrer los campos y crearlos dinámicamente
datos.campos.forEach((campo) => {
  // Crear el párrafo contenedor <p>
  const p = document.createElement("p");

  // Crear el <label>
  const label = document.createElement("label");
  label.textContent = campo.label + ": ";
  label.setAttribute("for", campo.id);

  // Crear el <input>
  const input = document.createElement("input");
  input.id = campo.id;
  input.name = campo.name;

  // Si el campo es obligatorio, añadimos el atributo HTML5 'required'
  if (campo.obligatorio) {
    input.required = true;
  }

  // Meter elementos en el párrafo y el párrafo en el formulario
  // IMPORTANTE: insertamos ANTES del botón de validar
  p.append(label);
  p.append(input);
  formulario.insertBefore(p, botonValidar);
});
