
import React, { useState } from 'react';

function Mycomponent() {

    const [name, setName] = useState("");

    const updateName = () => {
        setName("Lekan project");
    };

    return (
        <div>
            <p>Name: {name}</p>

            <button onClick={updateName}>
                Set Name
            </button>
        </div>
    );
}

export default Mycomponent;
