// import React from "react";
const ProductPricing = () => {
    const products =[
        {id : 1, name: "Phone", price: 200, discount: 20},
        {id : 2, name: "PS5", price: 32000, discount: 750},
        {id : 3, name: "laptop", price: 20000, discount: 500},
    ];
    return (
        <div>
            <h3>Bang gia chi tiet</h3>
            {

            }
            {products.map((p) => (
                <div key ={p.id} style ={{marginBottom: "20px", borderBottom: "1px solid gray"}}>
                    <h4>San pham : {p.name}</h4>
                    <p>Gia goc : {p.price}$</p>
                    <p>Giam gia : {p.discount}$</p>
                    <p>
                        <strong>Gia thuc te : {p.price - p.discount}$ </strong>
                    </p>
                </div>
            ))}
        </div>
    );
};

export default ProductPricing;