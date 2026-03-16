import React, { useState } from 'react'
import "./Home.css"

import bg from "../../assets/bg0.gif"
import { category } from '../../Categories'
import Product from '../../Component/Product/Product'
import { dummydata } from '../../dummydata'
function Home() {

  let [cate,setcate] = useState(dummydata)
  function filterProducts(category){
   const updatedata= dummydata.filter((item)=>(item
    .category===category))
    setcate(updatedata)
  }
  return (
    <div className='home'>
     
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>
      <div className="category-section">
        {category.slice(0,5).map((item)=>(
            <div className="category-card" onClick={()=>{
              filterProducts(item.name)
            }}>
              <img src={item.image} alt="" />
              <span>{item.name}</span>
            </div>
        ))}
      </div>
      <h1>Trending Products</h1>
      <div className="product-section">
       
        {cate.slice(0,5).map((item)=>(
          <Product name={item.name} price={item.price} 
          image={item.image} id={item.id}/>
        ))}
      </div>
  
    </div>
  )
}

export default Home
