import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "./AppContextProvider";
import "./Product.css";
export default function Product() {
  const { products, setProducts, cart, setCart } = useContext(AppContext);
  // throw new Error("Error in Product Component");
  const addToCart = (product) => {
    setCart([...cart, {...product,quantity:1}]);
  };
  return (
    <div className="row">
      {products &&
        products.map((product) => (
          <div key={product.id}>
            <img src={product.imgUrl} width={300} alt="" />
            <h3><Link to={`productdetails/${product.id}`}>{product.name}</Link></h3>
            <p>{product.desc}</p>
            <h4>{product.price}</h4>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
    </div>
  );
}
