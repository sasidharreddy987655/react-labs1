import React from "react";

const ServiceCard = ({ service }) => (
  <div className="col-md-4 mb-3">
    <div className="card h-100 p-3">
      <h5 className="mb-2">{service.serviceName}</h5>
      <div className="mb-2">Price: ₹{service.price}</div>
      <div className="mb-1"><b>Fabrics Available:</b></div>
      <ul className="mb-0">
        {service.fabricsAvailable.map(f => <li key={f}>{f}</li>)}
      </ul>
    </div>
  </div>
);

const TailorShop = () => {
  const services = [
    { id: 1, serviceName: "Shirts",  price: 300, fabricsAvailable: ["Cotton", "Linen", "Polyester"] },
    { id: 2, serviceName: "Pants",   price: 400, fabricsAvailable: ["Denim", "Cotton"] },
    { id: 3, serviceName: "Lehenga", price: 2500, fabricsAvailable: ["Silk", "Georgette"] },
    { id: 4, serviceName: "Blouse",  price: 600, fabricsAvailable: ["Silk", "Cotton"] }
  ];

  return (
    <div className="container">
      <div className="mb-3">
        <h4>Classic Tailors</h4>
        <div>Near Market Road</div>
      </div>
      <div className="row">
        {services.map(s => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  );
};

export default TailorShop;