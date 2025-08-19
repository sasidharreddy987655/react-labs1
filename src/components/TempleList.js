import React from "react";

const TempleList = () => {
  const temples = [
    { id: 1, name: "Tirupati Temple", location: "Tirupati", deities: ["Venkateswara"] },
    { id: 2, name: "Meenakshi Temple", location: "Madurai", deities: ["Meenakshi", "Sundareswarar"] },
    { id: 3, name: "Jagannath Temple", location: "Puri", deities: ["Jagannath", "Balabhadra", "Subhadra"] }
  ];

  return (
    <table className="table table-striped">
      <thead>
        <tr><th>Temple</th><th>Location</th><th>Deities</th></tr>
      </thead>
      <tbody>
        {temples.map(t => (
          <tr key={t.id}>
            <td>{t.name}</td>
            <td>{t.location}</td>
            <td>
              <ul className="mb-0">
                {t.deities.map(d => <li key={d}>{d}</li>)}
              </ul>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TempleList;