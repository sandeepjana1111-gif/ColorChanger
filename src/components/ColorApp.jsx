import React from 'react'

const ColorApp = ({ setColor, colors, bgColor }) => {
  return (
    <div className="flex justify-center flex-col items-center gap-26">
      <h1 className="text-3xl text-gray-400 ">Color Switcher App</h1>

      <div className="flex justify-center gap-8">
        {colors.map((btnColor) => {
          return (
            <button
              key={btnColor}
              onClick={() => setColor(btnColor.toLowerCase())}
              className="py-2 px-8 rounded-2xl border-none bg-gray-700 cursor-pointer 
        text-white font-mono transition duration-300 hover:scale-105 hover:bg-gray-600
        "
            >
              {btnColor}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ColorApp
