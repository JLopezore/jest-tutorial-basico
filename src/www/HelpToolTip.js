import { color, m } from 'framer-motion';
import { line, text } from 'framer-motion/client';
import { Container } from 'lucide-react';
import React, { useState } from 'react';

const styles= {
    Container: {
        position: 'relative',
        display: 'inline-block',
        marginLeft: '10px' },
    icon:{
        cursor: 'pointer',
        backgroundColor: '#007bff',
        color: 'white',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        textAlign: 'center',
        lineHeight: '20px',
        fontSize: '14px',
        lineHeight: '20px',
    },
    tooltip:{
        position: 'absolute',
        bottom: '125%',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#333',
        color: '#fff',
        padding: '5px 8px',
        borderRadius: '4px',
        with: '200px',
        zIndex: '1',
        fontSize: '12px',
        textAlign: 'center',
    }
};

const HelpToolTip = ({ text }) => {
    const [iVisible, setIsVisible] = useState(false);

    return (
        <div style={styles.Container}>
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            <div style={styles.icon}>?</div>
            
            {iVisible && (<div style={styles.tooltip}>
                {/* Aqui va el contenido de documentación del ususario */}
                    {text}
                </div>
            )}
        </div>
    )
}
export default HelpToolTip;