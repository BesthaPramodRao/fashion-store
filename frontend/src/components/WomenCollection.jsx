import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const WomenCollection = () => {

    const { products } = useContext(ShopContext);
    const [womenProducts, setWomenProducts] = useState([]);

    useEffect(() => {
        // Filter products for category 'Women' and price > 1500
        const filtered = Array.isArray(products)
            ? products.filter(item => item.category === 'Women' && item.price > 1000)
            : [];
        setWomenProducts(filtered.slice(0, 10));
    }, [products])
    
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>   
            <Title text1={'WOMEN'} text2={'COLLECTIONS'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                Celebrate every moment with our Women’s Collection. Whether it’s chic everyday essentials or elegant ethnic wear, 
                we bring you the latest trends with unmatched comfort and elegance.
            </p>
        </div>

        {/* Rendering Products*/}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {
                womenProducts.map((items, index) => (
                    <ProductItem key={index} id={items._id} image={items.image} name={items.name} price={items.price}/>
                ))
            }
        </div>
    </div>
  )
}

export default WomenCollection
