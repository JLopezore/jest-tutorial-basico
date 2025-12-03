// Esta función usa un 'callback' 
function executeAction(callback, username) {
    console.log(`Action registred for ${username}`);
    callback(username);
}
module.exports = { executeAction };