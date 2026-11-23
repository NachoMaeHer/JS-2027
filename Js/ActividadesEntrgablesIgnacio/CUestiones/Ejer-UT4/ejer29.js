let salaries = {
  John: 100,
  Pete: 300,
  Mary: 250,
};

function topSalary(salaries) {
  let maximoSalario = 0;
  let personaMaxSalario = null;

  for (let [nombre, salario] of Object.entries(salaries)) {
    if (salario > maximoSalario) {
      maximoSalario = salario;
      personaMaxSalario = nombre;
    }
  }
  return personaMaxSalario;
}
console.log(topSalary(salaries));
