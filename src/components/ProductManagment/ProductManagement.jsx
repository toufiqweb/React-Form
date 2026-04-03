import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

const ProductManagement = () => {
    
    const [products , setProducts] = useState([])
    console.log(products);
    
    return (
        <>
            <h2>Product Management</h2>
            <ProductForm products={products} setProducts={setProducts}/>
            <ProductTable products={products}/>
        </>
    );
};

export default ProductManagement;