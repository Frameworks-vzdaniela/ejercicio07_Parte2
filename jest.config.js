export default {
  // Indica que el entorno de pruebas es Node.js
  testEnvironment: 'node',

  // Informa a Jest que no debe intentar transformar archivos con Babel
  transform: {},

  // Ayuda a Jest a encontrar tus archivos de prueba
  testMatch: ['**/test/**/*.test.js'],

  // Muestra una descripción de cada test mientras se ejecutan
  verbose: true,
}
