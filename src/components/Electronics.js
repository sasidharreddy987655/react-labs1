import React, { useState } from "react";

const Electronics = () => {
  const [name] = useState("Headphones");
  const [brand, setBrand] = useState("Sony");
  const [price, setPrice] = useState(2999);

  return (
    <div className="card p-3">
      <p><b>Name:</b> {name}</p>
      <p><b>Brand:</b> {brand}</p>
      <p><b>Price:</b> ₹{price}</p>
      <div className="d-flex gap-2">
        <button className="btn btn-secondary" onClick={() => setBrand("JBL")}>Change Brand to JBL</button>
        <button className="btn btn-success" onClick={() => setPrice(p => p + 500)}>Increase Price ₹500</button>
      </div>
    </div>
  );
};

export default Electronics;