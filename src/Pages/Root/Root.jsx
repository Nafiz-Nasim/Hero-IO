import React from 'react'
import { Outlet } from 'react-router'
import Nav from '../../Components/Nav/Nav'
import Fotter from '../../Components/Fotter/Fotter'

export default function Root() {
  return (
    <div>
        <Nav/>
 <Outlet></Outlet>
 <Fotter/>


    </div>
  )
}
