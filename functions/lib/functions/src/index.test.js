"use strict";
// Mockear el módulo 'firebase-functions' antes de cualquier importación.
const mockOnRequest = jest.fn(() => () => { });
jest.mock('firebase-functions', () => ({
    https: {
        onRequest: mockOnRequest,
    },
}));
// Mockear nuestra aplicación Hono para aislar la prueba.
const mockApp = { name: 'my-app' };
jest.mock('../../backend', () => mockApp);
// Importar el 'handle' mockeado a través de moduleNameMapper
const { handle } = require('hono/adapter/firebase');
describe('Cloud Functions Entry Point (index.ts)', () => {
    beforeEach(() => {
        // Limpiar los mocks antes de cada prueba para asegurar un estado limpio.
        jest.clearAllMocks();
    });
    it('should create an https function and wire it to the Hono app via the adapter', () => {
        // Importar el archivo index.ts. Esto ejecutará el código y definirá las funciones.
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const myFunctions = require('./index');
        // 1. Verificar que la función 'api' se exporta correctamente.
        expect(myFunctions.api).toBeDefined();
        // 2. Verificar que el adaptador 'handle' de Hono fue llamado con nuestra app.
        expect(handle).toHaveBeenCalledWith(mockApp);
        // 3. Verificar que 'functions.https.onRequest' fue llamado con el resultado del adaptador.
        expect(mockOnRequest).toHaveBeenCalledWith(expect.any(Function));
    });
});
//# sourceMappingURL=index.test.js.map