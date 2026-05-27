import React, {  useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "./AppContextProvider";
export default function ProductDetails() {
  const { products } = useContext(AppContext);
  const { id } = useParams();
  const product = products.find((element) => element.id === Number(id));
  return (
    <div>
      ProductDetails
      <h2>{product.name}</h2>
      <p>{product.desc}</p>
      <h3>{product.price}</h3>
    </div>
  );
}
