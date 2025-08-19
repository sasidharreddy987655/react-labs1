import React, { Component } from "react";

class MenuItem extends Component {
  render() {
    const { name, price, category, available } = this.props;
    return (
      <div className="col-md-4 mb-3">
        <div className="card h-100 p-3">
          <h6 className="mb-1">{name}</h6>
          <div>Category: {category}</div>
          <div>Price: ₹{price}</div>
          <div>Available: {available ? "Yes" : "No"}</div>
        </div>
      </div>
    );
  }
}

class Restaurant extends Component {
  render() {
    const items = [
      { id: 1, name: "Paneer Tikka", price: 180, category: "Starter", available: true },
      { id: 2, name: "Veg Biryani", price: 220, category: "Main", available: true },
      { id: 3, name: "Gulab Jamun", price: 90, category: "Dessert", available: false }
    ];

    return (
      <div>
        <div className="mb-2"><b>Name:</b> Spice Route</div>
        <div className="mb-2"><b>Location:</b> City Center</div>
        <div className="mb-3"><b>Open Hours:</b> 11:00 AM – 11:00 PM</div>

        <div className="row">
          {items.map(i => <MenuItem key={i.id} {...i} />)}
        </div>
      </div>
    );
  }
}

export default Restaurant;