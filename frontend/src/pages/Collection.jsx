import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

  const  { products, search, showSearch } = useContext(ShopContext);
  const [showFilter,setShowFilter] = useState(false);
  const [filterProducts,setFilterProducts] = useState([]);
  const [category,setCategory] = useState([]);
  const [subCategory,setSubCategory] = useState([]);
  const [sortType,setSortType] = useState('relavent');

  const toggleCategory = (e) => {

    if(category.includes(e.target.value)) {
      setCategory(prev=> prev.filter(item => item !== e.target.value))
    }
    else {
      setCategory(prev => [...prev,e.target.value])
    }
  }


  const toggleSubCategory = (e) => {

    if(subCategory.includes(e.target.value)) {
      setSubCategory(prev=> prev.filter(item => item !== e.target.value))
    }
    else {
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      const searchLower = search.toLowerCase();
      productsCopy = productsCopy.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        (item.category && item.category.toLowerCase().includes(searchLower)) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(searchLower))
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProducts(productsCopy)
  }


  const sortProduct = () => {

    let filterProductCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(filterProductCopy.sort((a,b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProducts(filterProductCopy.sort((a,b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }
  }

  useEffect (() => {
    applyFilter();
  },[category,subCategory,search,showSearch,products])


  useEffect (()=>{
    sortProduct();
  },[sortType])


  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 border-t'>

      {/* Filter Options */}
      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Men'} onChange={toggleCategory} /> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Women'} onChange={toggleCategory} /> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Girls'} onChange={toggleCategory} /> Girls
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Boys'} onChange={toggleCategory} /> Boys
            </p>
          </div>
        </div>
        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>Topwear</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'T-Shirts'} onChange={toggleSubCategory} /> T-Shirts
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Casual Shirts'} onChange={toggleSubCategory} /> Casual Shirts
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Formal Shirts'} onChange={toggleSubCategory} /> Formal Shirts
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Sweatshirts'} onChange={toggleSubCategory} /> Sweatshirts
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Sweaters'} onChange={toggleSubCategory} /> Sweaters
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Jackets'} onChange={toggleSubCategory} /> Jackets
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Suits'} onChange={toggleSubCategory} /> Suits
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Tops'} onChange={toggleSubCategory} /> Tops
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Dresses'} onChange={toggleSubCategory} /> Dresses
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Sarees'} onChange={toggleSubCategory} /> Sarees
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Kurtas'} onChange={toggleSubCategory} /> Kurtas
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Jumpsuits'} onChange={toggleSubCategory} /> Jumpsuits
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>Bottomwear</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Jeans'} onChange={toggleSubCategory} /> Jeans
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Casual Trousers'} onChange={toggleSubCategory} /> Casual Trousers
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Formal Trousers'} onChange={toggleSubCategory} /> Formal Trousers
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Shorts'} onChange={toggleSubCategory} /> Shorts
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Track Pants'} onChange={toggleSubCategory} /> Track Pants
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Joggers'} onChange={toggleSubCategory} /> Joggers
            </p>
             <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Leggins'} onChange={toggleSubCategory} /> Leggins
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>Footwear</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Casual Shoes'} onChange={toggleSubCategory} /> Casual Shoes
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Sports Shoes'} onChange={toggleSubCategory} /> Sports Shoes
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Flip Flops'} onChange={toggleSubCategory} /> Flip Flops
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Sandals'} onChange={toggleSubCategory} /> Sandals
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Formal Shoes'} onChange={toggleSubCategory} /> Formal Shoes
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Flats'} onChange={toggleSubCategory} /> Flats
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Boots'} onChange={toggleSubCategory} /> Boots
            </p>
            <p className='flex gap-2'>
              <input className='w-3 cursor-pointer' type="checkbox" value={'Heels'} onChange={toggleSubCategory} /> Heels
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */} 
      <div className='flex-1 lg:mt-5'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* Product Sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item,index)=> (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Collection
