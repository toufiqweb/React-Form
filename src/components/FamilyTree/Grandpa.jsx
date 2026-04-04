import React, { use } from "react";
import Dad from "./Dad";
import Uncle from "./Uncle";
import Aunt from "./Aunt";
import { DonationContext } from "./FamilyTree";

const Grandpa = ({money , setMoney}) => {
  const {donation ,} = use(DonationContext)
  return (
    <div className="p-4 border-2 m-5 border-amber-500 rounded-2xl">
      <h2>Grandpa</h2>
      {/* <h3>Money : {money}</h3> */}
      <h3>Money : {donation}</h3>
      <section className="flex justify-between">
        <Dad money={money} setMoney={setMoney}/>
        <Uncle />
        <Aunt />
      </section>
    </div>
  );
};

export default Grandpa;
