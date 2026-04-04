import React from 'react';

const Special = ({money ,setMoney}) => {
    return (
        <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <h3>Special</h3>
            <h4>{money}</h4>
            <button onClick={()=> setMoney(money + 1000)} className='p-2 bg-blue-600 rounded-xl'>Add Money</button>
        </div>
    );
};

export default Special;