import React from "react";
import "./Categories.css";
import { Link } from "react-router";
import { ProdAPI } from "../../global/ProdAPI";

export const Categories = () => {
    const { data } = ProdAPI.useCatQuery();

    return (
        <React.Fragment>
            <section className="cat__container">
                <h1>Categories</h1>
                <article className="cat__grid">
                    {data && data.map((cat) => (
                        <Link 
                            key={cat.name}
                            className="cat__card"
                            to={`/products/${encodeURIComponent(cat.name)}`}
                        >
                            <h2>{cat.name}</h2>
                        </Link>
                    ))}
                </article>
            </section>
        </React.Fragment>
    );
};


