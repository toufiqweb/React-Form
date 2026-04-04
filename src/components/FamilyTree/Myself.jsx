import React from 'react';
import Special from './Special';

const Myself = ({money , setMoney}) => {
    return (
        <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <h3>Myself</h3>
            <Special money={money} setMoney={setMoney}/>
        </div>
    );
};

export default Myself;