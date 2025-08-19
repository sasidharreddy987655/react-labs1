import React from "react";

import GroceryList from "./components/GroceryList";
import Car from "./components/Car";
import Phone from "./components/Phone";
import SweetstList from "./components/SweetstList";
import Electronics from "./components/Electronics";
import CanteenMenu from "./components/CanteenMenu";
import JuiceList from "./components/JuiceList";
import Restaurant from "./components/Restaurant";
import TempleList from "./components/TempleList";
import TailorShop from "./components/TailorShop";

export default function App() {
  return (
    <div className="container my-4">
      <h1 className="mb-4">React Labs Project</h1>

      <h2 className="mt-4">1) Grocery List</h2>
      <GroceryList items={["Rice", "Wheat", "Sugar", "Milk", "Oil"]} />

      <h2 className="mt-4">2) Car (class, props only)</h2>
      <Car brand="Toyota" model="Fortuner" color="Black" year="2022" />

      <h2 className="mt-4">3) Phone (useState)</h2>
      <Phone />

      <h2 className="mt-4">4) Sweetst List</h2>
      <SweetstList />

      <h2 className="mt-4">5) Electronics (multiple states)</h2>
      <Electronics />

      <h2 className="mt-4">6) Canteen Menu (parent + child)</h2>
      <CanteenMenu />

      <h2 className="mt-4">7) Juice List (table)</h2>
      <JuiceList />

      <h2 className="mt-4">8) Restaurant</h2>
      <Restaurant />

      <h2 className="mt-4">9) Temple List</h2>
      <TempleList />

      <h2 className="mt-4">10) Tailor Shop</h2>
      <TailorShop />
    </div>
  );
}