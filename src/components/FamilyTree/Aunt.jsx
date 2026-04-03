import React from "react";
import Cousin from "./Cousin";

const Aunt = () => {
  return (
    <div className="p-4 border-2 m-5 border-amber-500 rounded-2xl">
      <h3>Aunt</h3>
      <Cousin name="Zoro" />
      <Cousin name="Nami" />
    </div>
  );
};

export default Aunt;
