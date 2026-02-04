import "./Navbar.css";
import { NavLink } from "react-router";

export const Navbar = () => {
    return (
        <header className="nav__header">
            <nav className="navbar">
                <NavLink 
                    className={"nav__logo"}
                    to={"/categories"}
                >
                    ShopDemo
                </NavLink>
                <div className="nav__links">
                    <NavLink 
                        to={"/categories"}
                        >Categories
                    </NavLink>
                    <NavLink 
                        to={"/products"}
                        >Products
                    </NavLink>
                    <NavLink 
                        className={"nav__cart"} 
                        to={"/cart"}
                        >Cart
                        <span className="nav__badge"></span>
                    </NavLink>
                </div>
            </nav>
        </header>
    );
};


