import React from "react";

const ProductTable = ({ products }) => {
  return (
    <div>
      <h2>{products.length}</h2>
      <table className="flex flex-col justify-self-center">
        <thead className=" border-2 ">
          <tr className="flex  border-2 text-center justify-between items-center">
            <th className=" border-r-2 text-center p-3">No.</th>
            <th className=" border-r-2 text-center p-3">Product</th>
            <th className=" border-r-2 text-center p-3">Price</th>
            <th className=" border-r-2 text-center p-3">Quantity</th>
          </tr>
        </thead>
        <tbody className=" border-2 ">
          {products.map((product, index) => (
            <tr className="flex  border-2 text-center justify-between items-center">
              <td className=" border-r-2 text-center p-3">{index + 1}</td>
              <td className=" border-r-2 text-center p-3">{product.name}</td>
              <td className=" border-r-2 text-center p-3">{product.price}</td>
              <td className=" border-r-2 text-center p-3">
                {product.quantity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
