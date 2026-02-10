import { getServerSession } from '@/lib/get-session'
import React from 'react'
import { NavbarClient } from './navbar-client'

const Navbar = async () => {
    const session = await getServerSession()
    const user = session?.user
  return <NavbarClient user={user}/>
}

export default Navbar