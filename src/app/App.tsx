import "./App.css";
import { Routes, Route, Navigate } from "react-router";
import { Layout } from "../routes/Layout";
import { Categories } from "../pages/cat/Categories";
import { Products } from "../pages/prod/Products";
import { Cart } from "../pages/cart/Cart";

export const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to={"/categories"} replace /> } />
                <Route path="/categories" element={<Categories />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:category" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>
        </Layout>
    );
};


