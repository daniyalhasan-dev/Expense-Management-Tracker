import React, { useContext } from 'react'
import { mainContext } from '../context/mainContextAPI'

const AllExpence = () => {

  const {allExpence} = useContext(mainContext)

  const calCulateMoney = (purpose)=>{

    if (allExpence.length<=0) {
      return 0
    }

    const expence = allExpence.filter((cur,i)=>cur.purpose == purpose).map((cur)=>parseInt(cur.price))

    if (allExpence.length<=1) {
      return expence[0]
    }

    const price = expence.reduce((pre,cur)=>pre+cur)
    return price
  }
  



  return (
    <>
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-y-5'>
      <div className='w-[96%] lg:w-[80%] py-5 px-3 rounded border border-gray-300 mx-auto'>
        <p className='font-bold text-2xl text-green-500'>Income</p>
        <p className='text-3xl font-bold text-end text-green-700'>&#36; {calCulateMoney('income') || 0}</p>
      </div>
      <div className='w-[96%] lg:w-[80%] py-5 px-3 rounded border border-gray-300 mx-auto'>
        <p className='font-bold text-2xl text-red-500'>Expence</p>
        <p className='text-3xl font-bold text-end text-red-700'>&#36; {calCulateMoney('expence') || 0}</p>
      </div>
    </div>
    </>
  )
}

export default AllExpence