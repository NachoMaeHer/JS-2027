function numero(...num) {
  let pepe = {
    numMax: Math.max(...num),
    numMin: Math.min(...num),
  };
  return pepe;
}
console.log(numero(1, 2, 3, 4, 5, 6, 7, 8, 9));
