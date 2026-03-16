import React from 'react'
import { FaShopify } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import { IoMdSearch } from "react-icons/io";
import "./Nav.css"
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
function Nav() {
  let dispatch=useDispatch()
  let items=useSelector(state=>state)

  return (
  <div className="nav">
      <div className='top-nav'>
        <Link><div className="logo">
          <span>Vega-Shop</span> 
          <FaShopify /> 
        </div>
        </Link>
        <form action="" className='search-box'>
          <input type="text" placeholder='search items..' />
              <button><IoMdSearch /></button>
        </form>
        <Link to="/cart"><div className="cart-box">
        <CiShoppingCart />
        <span>{items.cart.length}</span>
        </div></Link>
      
    </div>
    
    <div className="bottom-nav">
     <Link to="/"> <li>Home</li></Link>
     <Link to="/shop"> <li>Shop</li></Link>
     <Link to="/cart"> <li>Cart</li></Link>
     <Link to="/contact"> <li>Contact</li></Link>
    </div>
  </div>
  )
}

export default Nav
