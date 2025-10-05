import 'jest';

// Mockear el módulo 'firebase-functions' antes de cualquier importación.
// Esto nos permite espiar las llamadas a sus métodos.
const mockOnRequest = jest.fn();
jest.mock('firebase-functions', () => ({
  https: {
    onRequest: mockOnRequest,
  },
}));

// Mockear nuestra aplicación Hono para aislar la prueba.
// Solo nos interesa saber que su método 'fetch' se está usando, no lo que hace.
const mockAppFetch = jest.fn();
jest.mock('./app', () => ({
  __esModule: true, // Necesario para mockear un export default en ES Modules
  default: {
    fetch: mockAppFetch,
  },
}));

describe('Cloud Functions Entry Point (index.ts)', () => {
  beforeEach(() => {
    // Limpiar los mocks antes de cada prueba para asegurar un estado limpio.
    jest.clearAllMocks();
  });

  it('should create an https function and wire it to the Hono app', () => {
    // Importar el archivo index.ts. Esto ejecutará el código y definirá las funciones.
    const myFunctions = require('./index');

    // 1. Verificar que la función 'api' se exporta correctamente.
    expect(myFunctions.api).toBeDefined();

    // 2. Verificar que 'functions.https.onRequest' fue llamado exactamente una vez.
    expect(mockOnRequest).toHaveBeenCalledTimes(1);

    // 3. Verificar que se pasó el método 'fetch' de nuestra app Hono como manejador.
    expect(mockOnRequest).toHaveBeenCalledWith(mockAppFetch);
  });
});