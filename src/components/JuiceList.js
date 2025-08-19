import React from "react";

const Juice = ({ id, name, price }) => (
  <tr>
    <td>{id}</td>
    <td>{name}</td>
    <td>₹{price}</td>
  </tr>
);

const JuiceList = () => {
  const juices = [
    { id: 1, name: "Mango", price: 80 },
    { id: 2, name: "Orange", price: 70 },
    { id: 3, name: "Pineapple", price: 90 }
  ];

  return (
    <table className="table table-bordered">
      <thead>
        <tr><th>ID</th><th>Name</th><th>Price</th></tr>
      </thead>
      <tbody>
        {juices.map(j => <Juice key={j.id} {...j} />)}
      </tbody>
    </table>
  );
};

export default JuiceList;