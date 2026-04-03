import React from 'react';
import Grandpa from './Grandpa';
import Dad from './Dad';
import Uncle from './Uncle';
import Aunt from './Aunt';

const FamilyTree = () => {
    return (
        <div className='p-4 border-2 m-5 border-amber-500 rounded-2xl'>
            <Grandpa/>
            <section className='flex justify-between'>
                <Dad/>
                <Uncle/>
                <Aunt/>
            </section>
        </div>
    );
};

export default FamilyTree;