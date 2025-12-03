import React, { useState } from 'react';
import HelpToolTip from './HelpToolTip';

const RegistrationForm = () => {
    return (
        <form>
            <div style={{padding: '20px', fontFamily: 'Arial'}}>
                <h2>Crear Cuenta Nueva</h2>
                {/* Campo de Nombre de Usuario */}
                <div style={{marginBottom: '15px'}}>
                    <label>
                        Nombre de Usuario:
                        <input type="text" name="username" style={{marginLeft: '10px', padding: '5px'}} />
                    </label>
                    <input type='text' placeholder='ej: JackP888'/>
                    <HelpToolTip text="Elige un nombre de usuario unico. Será visible para otros usuarios. No use un nombre real completo" />
                </div>
                {/* Campo de Contraseña */}
                <div style={{marginBottom: '15px'}}>
                    <label>
                        Contraseña:
                        <input type="password" name="password" style={{marginLeft: '10px', padding: '5px'}} />
                    </label>
                    <HelpToolTip text="La contraseña debe tener al menos 8 caracteres, incluir una letra mayúscula , una minuscula y un número." />
                </div>
                <button>Registrarse</button>
            </div>
        </form>
    );
};

export default RegistrationForm;