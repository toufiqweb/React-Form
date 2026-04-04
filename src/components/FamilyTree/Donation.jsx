import React, { use } from 'react';
import { DonationContext } from './FamilyTree';

const Donation = () => {
    const { donation , setDonation } = use(DonationContext)
    return (
        <div>
            <button onClick={() => {setDonation(donation + 2000)}} className='p-2 rounded-xl bg-orange-400 text-white'>Donate</button>
        </div>
    );
};

export default Donation;