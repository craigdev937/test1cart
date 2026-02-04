import React from "react";
import "./Products.css";
import { ProdAPI } from "../../global/ProdAPI";

export const Products = () => {
    const { data } = ProdAPI.useProdQuery();
    const PR = data && data.products;
    console.log(PR);

    return (
        <React.Fragment>
            <h1>Products</h1>
        </React.Fragment>
    );
};


