import React from "react";

import ProductList from "./components/ProducList";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";

const App = () => {
  return (
    <div>
      <h1>Shopping Cart – Redux Demo</h1>
      <div style={{ display: "flex", gap: 40 }}>
        <ProductList />
        <Cart />
        <Wishlist />
      </div>
    </div>
  );
};

export default App;
