import React from 'react';
import product from '../product';

function Description() {
    return (
        <p className='card-text text-muted'>{product.description}</p>
    )
}
export default Description;