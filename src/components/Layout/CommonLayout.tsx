import  { type ReactNode } from 'react'

import Footer from './Footer'
import Navbar from './Navbar'

interface Iprops {
    children :ReactNode
}

const CommonLayout = ({children} :Iprops) => {
  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar></Navbar>
      <div className='flex-1 container mx-auto'>
        {children}
      </div>
      <Footer></Footer>
    </div>
  )
}

export default CommonLayout
