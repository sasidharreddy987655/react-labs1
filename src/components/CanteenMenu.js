import React from "react";

const CanteenItem = ({ name, price, category, available }) => (
  <div className="col-md-4 mb-3">
    <div className="card h-100 p-3">
      <h6 className="mb-1">{name}</h6>
      <div>Category: {category}</div>
      <div>Price: ₹{price}</div>
      <div>Available: {available ? "Yes" : "No"}</div>
    </div>
  </div>
);

const CanteenMenu = () => {
  const items = [
    { id: 1, name: "Idli", price: 30, category: "Breakfast", available: true },
    { id: 2, name: "Veg Thali", price: 120, category: "Lunch", available: true },
    { id: 3, name: "Samosa", price: 15, category: "Snack", available: false }
  ];

  return (
    <div>
      <div className="mb-2"><b>Canteen:</b> Campus Bites</div>
      <div className="mb-2"><b>Location:</b> Main Block</div>
      <div className="mb-3"><b>Open Hours:</b> 8:00 AM – 6:00 PM</div>

      <div className="row">
        {items.map(i => <CanteenItem key={i.id} {...i} />)}
      </div>
    </div>
  );
};

export default CanteenMenu;