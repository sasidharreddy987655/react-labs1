import React, { Component } from "react";

class Car extends Component {
  render() {
    const { brand, model, color, year } = this.props;
    return (
      <div className="card p-3">
        <h5>Car Details</h5>
        <p><b>Brand:</b> {brand}</p>
        <p><b>Model:</b> {model}</p>
        <p><b>Color:</b> {color}</p>
        <p><b>Year:</b> {year}</p>
      </div>
    );
  }
}

export default Car;