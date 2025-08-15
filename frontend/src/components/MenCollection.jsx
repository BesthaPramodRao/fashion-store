import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const MenCollection = () => {

    const { products } = useContext(ShopContext);
    const [menProducts, setMenProducts] = useState([]);

    useEffect(() => {
        // Filter products for category 'Men'
        const filtered = Array.isArray(products)
            ? products.filter(item => item.category === 'Men' && item.price > 1500)
            : [];
        setMenProducts(filtered.slice(0, 10));
    }, [products])
    
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>   
            <Title text1={'MEN'} text2={'COLLECTIONS'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                Redefine your wardrobe with our premium Men’s Collection. From crisp formal shirts to relaxed casual wear, 
                each piece is crafted to keep you looking sharp and feeling confident—whatever the occasion.
            </p>
        </div>

        {/* Rendering Products*/}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                menProducts.map((items, index) => (
                    <ProductItem key={index} id={items._id} image={items.image} name={items.name} price={items.price}/>
                ))
            }
        </div>
    </div>
  )
}

export default MenCollection
