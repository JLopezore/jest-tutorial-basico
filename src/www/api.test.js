// Mock manual de axios para evitar cargar la implementación ESM real
jest.mock('axios', () => ({
    get: jest.fn().mockResolvedValue({
        data: {
            success: true,
            message: 'Mocked response success'
        }
    })
}));

const axios = require('axios');

test('La función que usa axios debe recibir datos simulados', async () => {
    const response = await axios.get('api/posts');
    expect(response.data.success).toBe(true);
    expect(response.data.message).toBe('Mocked response success');
});