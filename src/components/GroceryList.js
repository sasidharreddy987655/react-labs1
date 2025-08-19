import React from "react";

const GroceryList = ({ items = [] }) => {
  return (
    <div>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
      <button className="btn btn-primary" onClick={() => alert("Groceries Added to Cart!")}>
        Add to Cart
      </button>
    </div>
  );
};

export default GroceryList;