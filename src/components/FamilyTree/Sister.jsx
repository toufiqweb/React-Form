import React, { use } from "react";
import { PropertyContext } from "./FamilyTree";

const Sister = () => {
  //   const property = useContext(PropertyContext);
  const property = use(PropertyContext);
  return (
    <div className="p-4 border-2 m-5 border-amber-500 rounded-2xl">
      <h3>Sister</h3>
      <h3>{property}</h3>
    </div>
  );
};

export default Sister;
