import React, { createContext, useState } from 'react'

export const mainContext = createContext()

export const MainContextAPI = ({children}) => {

  const [allExpence,setAllExpence] = useState([])


  return (
    <mainContext.Provider value={{allExpence,setAllExpence}}>{children}</mainContext.Provider>
  )
}
