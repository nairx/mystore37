import React, { useContext, useState } from "react";
import { AppContext } from "./AppContextProvider";
export default function Products() {
  const { products, setProducts } = useContext(AppContext);
  const [product, setProduct] = useState({});
  const handleAdd = () => {
    setProducts([...products, product]);
  };
  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };
  return (
    <div>
      <p>
        <input
          type="number"
          onChange={(e) => setProduct({ ...product, id: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
        <input
          type="number"
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setProduct({ ...product, desc: e.target.value })}
        />
         <input
          type="text"
          onChange={(e) => setProduct({ ...product, imgUrl: e.target.value })}
        />
        <button onClick={handleAdd}>Add</button>
      </p>
      {products &&
        products.map((product) => (
          <li key={product.id}>
            {product.id}-{product.name}-{product.desc}-{product.price}-{product.imgUrl}
            <button onClick={()=>handleDelete(product.id)}>Delete</button>
          </li>
        ))}
    </div>
  );
}
