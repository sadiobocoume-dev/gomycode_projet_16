// src/components/Prix.js
import React from 'react';
import product from '../product';

function Prix() {
    return (
        <h4 className="text-success fw-bold">Prix : {product.prix}</h4>
    );
}
export default Prix;