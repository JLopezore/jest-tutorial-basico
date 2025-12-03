/**
 * Simular obtener datos de una api despues de 50ms 
 */

function fetchData() {
    return new Promise((resolve)=> {
        setTimeout(() => {
            resolve({id: 1, name: 'Advance Jest User'});
        },50);
    })
}

module.exports = { fetchData };