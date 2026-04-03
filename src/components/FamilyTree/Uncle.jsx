import React from 'react';
import Cousin from './Cousin';

const Uncle = () => {
    return (
        <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <h3>Uncle</h3>
            <Cousin name= "Sanji"/>
            <Cousin name= "Robin"/>
        </div>
    );
};

export default Uncle;