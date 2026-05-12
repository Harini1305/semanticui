import { Routes, Route, Link } from "react-router-dom";

import Products from "./Products";

import Product from "./Product";

const Routing = () => {
  return (
    <>
      <nav>
        <Link to="/">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Products />} />

        <Route path="/product/:id/:price/:qty" element={<Product />} />
      </Routes>
    </>
  );
};

export default Routing;
