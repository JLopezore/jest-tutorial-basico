const {fetchData} = require('./data');

// 1. Función de preuba que debe ser marcada como 'async'
test('fetchData debe retornar el objeto de usuario correcot', async () => {
    // 2. Usar 'await' para esperar la resolución de la promesa
    const data = await fetchData();
    // 3. Aserción para verificar el resultado esperado
    expect(data).toEqual({id: 1, name: 'Advance Jest User'});
});

// Matcher util para Promes: '.resolves'
// Puedes afirmar que una Promise se resuelve a un valor especifico 