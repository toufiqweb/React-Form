import React from 'react';
import Donation from './Donation';

const Cousin = ({name}) => {
    return (
          <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <h3>{name}</h3>
            {
                name === "Zoro" && <Donation/>
            }
        </div>
    );
};

export default Cousin;