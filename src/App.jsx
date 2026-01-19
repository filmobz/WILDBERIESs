import React from 'react'
import Menu from './Pages/Menu'
import Admin from './Pages/Admin'
import LIsts from './Pages/LIsts'
import Producs from './Pages/Producs'

export default function App() {
  return (
    <div className='flex min-h-screen '>
      <div className='h-screen w-1/5'>
        <Menu />
      </div>
      <div className='h-screen w-3/4'>
        <Admin />
        <div className='pt-2'>
          <LIsts className='pt-2' />
          <Producs className='pt-2' />
        </div>
      </div>
    </div>
  )
}
