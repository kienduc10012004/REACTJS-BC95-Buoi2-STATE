import React, { useState } from 'react'

export const Modal = () => {
  const dataGlasses =  [
      {
        "id": 1,
        "price": 30,
        "name": "GUCCI G8850U",
        "url": "./image/v1.png",
        "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 2,
          "price": 50,
          "name": "GUCCI G8759H",
          "url": "./image/v2.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 3,
          "price": 30,
          "name": "DIOR D6700HQ",
          "url": "./image/v3.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 4,
          "price": 70,
          "name": "DIOR D6005U",
          "url": "./image/v4.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 5,
          "price": 40,
          "name": "PRADA P8750",
          "url": "./image/v5.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 6,
          "price": 60,
          "name": "PRADA P9700",
          "url": "./image/v6.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 7,
          "price": 80,
          "name": "FENDI F8750",
          "url": "./image/v7.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 8,
          "price": 100,
          "name": "FENDI F8500",
          "url": "./image/v8.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      },
      {
          "id": 9,
          "price": 60,
          "name": "FENDI F4300",
          "url": "./image/v9.png",
          "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
      }
    ]

  const [glasses, setGlasses] = useState(dataGlasses[0])

  const changeGlasses = (id) => {
    let indexArray = id - 1
    setGlasses(dataGlasses[indexArray])
  }

  return (
    <div className='w-full h-screen bg-black/50 absolute'>
        <header className='px-5 py-5  bg-black/60 '>
            <h1 className='text-2xl text-center text-white font-medium'>TRY GLASSES APP ONLINE</h1>
        </header>

        <div className="flex flex-col items-center mt-7">
          {/* hình model */}
          <div className="flex justify-around w-200">
            <div className="w-60 rounded-lg relative">
              <img src="/image/model.jpg" alt="" className='rounded-lg w-full'/>

              <div className="bg-orange-400/50 p-1 absolute bottom-0 rounded-b-lg">
                <h2 className='text-xl text-blue-700 font-medium'>{glasses.name}</h2>
                <p className='text-white text-xs line-clamp-3 font-medium'>
                  {glasses.desc}
                </p>
              </div>

              <div className="w-32 absolute top-18 left-14">
                <img src={glasses.url} alt=""  className='w-full opacity-70'/>
              </div>
            </div>
            <div className="w-60 rounded-lg">
              <img src="/image/model.jpg" alt="" className='rounded-lg w-full'/>
            </div>
          </div>
          {/* option glass */}
          <div className="w-200">
            <div className="grid grid-cols-6 bg-white gap-3 w-full p-5 mt-10 justify-items-center">
              <button onClick={() => {
                changeGlasses(1)
              }} className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1">
                <img src="/image/g1.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(2)
              }}>
                <img src="/image/g2.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-2" onClick={() => {
                changeGlasses(3)
              }}>
                <img src="/image/g3.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-2" onClick={() => {
                changeGlasses(4)
              }}>
                <img src="/image/g4.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(5)
              }}>
                <img src="/image/g5.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(6)
              }}>
                <img src="/image/g6.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(7)
              }}>
                <img src="/image/g7.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(8)
              }}>
                <img src="/image/g8.jpg" alt="" className='w-full h-full'/>
              </button>

              <button className="cursor-pointer hover:border-red-700 hover:border-2 transition-all duration-80 rounded-lg  border w-20 h-15 bg-white p-1" onClick={() => {
                changeGlasses(9)
              }}>
                <img src="/image/g9.jpg" alt="" className='w-full h-full'/>
              </button>

            </div>
          </div>
        </div>
    </div>
  )
}
