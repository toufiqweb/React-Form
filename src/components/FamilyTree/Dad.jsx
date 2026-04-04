import React from 'react';
import Myself from './Myself';
import Sister from './Sister';

const Dad = ({money , setMoney}) => {
    return (
        <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <h3>Dad</h3>
            <section>
                <Myself money={money} setMoney={setMoney}/>
                <Sister/>
            </section>
        </div>
    );
};

export default Dad;