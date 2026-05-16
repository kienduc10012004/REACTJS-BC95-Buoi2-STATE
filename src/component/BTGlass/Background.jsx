import React from 'react'

export const Background = () => {
  return (
    <div className='w-full h-screen overflow-hidden absolute'>
        <img 
          src="/image/background.jpg" 
          className='w-full h-full object-cover' 
          alt="background" 
        />
    </div>
  )
}