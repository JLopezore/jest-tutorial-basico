let count = 0;

let dbConnection = null; // Simulación de una conxión a base de datos

// Se ejecuta UNA SOLA VEZ antes de que cominecen todas las pruebas en este a rchivo
beforeAll(()=> {
    dbConnection = 'Conexión_abierta';
});

beforeEach(()=> {
    // Antes de CADA prueba, reiniciamos el contador a 0
    count = 0;
})

// Se ejecuta UNA SOLA VEZ  después de que TODAS las pruebas hayan terminado.
afterAll(()=> {
    dbConnection = null;
    console.log('Base de datos cerrada');
})

test('debe incrementar la cuenta a 1 de nuevo (gracias a beforeEach)', () => {
    // Si no existiera el beforeEach, count aquí sería 1 del test anterior, y fallaría.
    count++;
    expect(count).toBe(1);
});

