import React from "react";

const MenuItem = ({ id, title, category, price, img, desc }) => {
  return (
    <div className="menu-item">
      <img src={img} alt={title} />
      <div>
        <h5>{title}</h5>
        <span>${price}</span>
      </div>
      <p>{desc}</p>
    </div>
  );
};

export default MenuItem;
