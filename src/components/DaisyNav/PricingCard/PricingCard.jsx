import React from "react";
import PricingFeature from "./PricingFeature";

const PricingCard = ({ pricing }) => {
  // console.log(pricing);
  const { name, price, description, features } = pricing;


  return (

    <div className=" flex flex-col border-2 p-4 bg-green-400 rounded-2xl">

      {/* card header */}
      <div>
        <h1 className="text-7xl">{name}</h1>
        <h1 className="text-3xl">{price}</h1>
      </div>

      {/* card body */}
      <div className=" flex-1 bg-green-300 p-3 rounded-2xl mt-8">
        <p className="mb-3">{description}</p>
        {features.map((feature, index) => (
          <PricingFeature 
          key={index} 
          feature={feature}>
          </PricingFeature>
        ))}
      </div>
      <button className="btn w-full mt-3">Subscribe</button>

    </div>
  );
};

export default PricingCard;
