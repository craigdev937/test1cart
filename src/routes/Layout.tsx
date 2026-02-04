import React from "react";
import "./Layout.css";
import { Navbar } from "./Navbar";

type Props = {
    children: React.ReactNode
};

export const Layout = ({ children }: Props) => {
    return (
        <React.Fragment>
            <section className="app__root">
                <Navbar />
                <main className="app__main">
                    { children }
                </main>
            </section>
        </React.Fragment>
    );
};


