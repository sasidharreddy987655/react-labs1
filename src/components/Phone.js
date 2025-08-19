import React, { useState } from "react";

const Phone = () => {
  const [phone, setPhone] = useState({ brand: "Samsung", model: "Galaxy S24", price: 70000 });

  const updatePrice = () => setPhone(p => ({ ...p, price: p.price + 5000 }));

  return (
    <div className="card p-3">
      <p><b>Brand:</b> {phone.brand}</p>
      <p><b>Model:</b> {phone.model}</p>
      <p><b>Price:</b> ₹{phone.price}</p>
      <button className="btn btn-warning" onClick={updatePrice}>Increase Price ₹5000</button>
    </div>
  );
};

export default Phone;