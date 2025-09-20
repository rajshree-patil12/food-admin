import { Route,Routes } from 'react-router-dom'
import React from 'react'
import Adddish from './Adddish'
import Dashboard from './Dashboard'
import Alldishes from './Alldishes'
import Orders from './Orders'
import Reviews from './Reviews'
import Customers from './Customers'

const MyRoutes = () => {
  return (
    <>
    <Routes>
      <Route path ='/' element={<Dashboard/>}/>
      <Route path ='/adddish' element={<Adddish/>}/>
      <Route path ='/alldish' element={<Alldishes/>}/>
      <Route path='/orders' element={<Orders/>}/>
      <Route path='/reviews' element={<Reviews />} />
      <Route path='/customers' element={<Customers />} />
      
    </Routes>
    </>
  )
}

export default MyRoutes