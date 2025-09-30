import React, { useContext } from 'react'
import counterContext from '../../context/context.js'

const add = () => {

  function checkAdd(){
    const value = useContext(counterContext)
      console.log()
  }
  return (
    <div className="c" onClick={() => {
      console.log("Add to do")
      checkAdd()
    }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"#fff"} fill={"white"}>
        <path d="M12 4V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 12H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default add
