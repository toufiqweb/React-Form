import React, { createContext, useState } from "react";
import Grandpa from "./Grandpa";

export const PropertyContext = createContext("");
export const DonationContext = createContext();

const FamilyTree = () => {
  const [money, setMoney] = useState(0);
  const [donation, setDonation] = useState(0);

  const property = "diamond";

  return (
    <div>
      <DonationContext.Provider value={{donation , setDonation}}>
        <PropertyContext.Provider value={property}>
          <Grandpa money={money} setMoney={setMoney} />
        </PropertyContext.Provider>
      </DonationContext.Provider>
    </div>
  );
};

export default FamilyTree;
