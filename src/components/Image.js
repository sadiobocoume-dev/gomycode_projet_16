import React from 'react';
import { Card } from 'react-bootstrap';
import product from '../product';

function Image() {
    return (
        <Card.Img
            variant="top"
            src={product.image}
            alt={product.name}
            className='w-100'
            style={{maxHeight: '300px', objectFit: 'cover' }}
        />
    )
}
export default Image;