const {executeAction} = require('./utils');
test('executeAction debe llamar al callback con el username correcto', () => {
    // 1. Crear un 'mock funciton' usando 'jest.fn()'
    const mockCallback = jest.fn();

    const username = "Tester_MaxPower";

    // 2. Llamar a la función SUT con el 'mock function' como dependencia
    executeAction(mockCallback, username);

    // 3. Verificación que el 'mock function' fue llamado correctamente
    expect(mockCallback).toHaveBeenCalled();

    // 4. Afirmar que fue llamado con el argumento correcto
    expect(mockCallback).toHaveBeenCalledWith('Tester_MaxPower');

    // 5. Afirmamos que solo fue llamado una vez:
    expect(mockCallback).toHaveBeenCalledTimes(1);
});