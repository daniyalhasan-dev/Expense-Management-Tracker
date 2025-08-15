import React, { useContext } from 'react'

const ListExpence = () => {
  return (
    <>
    <table className="w-full border table-auto my-10 py-3">
  <thead>
    <tr>
      <th className='border text-zinc-600 border-gray-300'>No</th>
      <th className='border text-zinc-600 border-gray-300'>Price</th>
      <th className='border text-zinc-600 border-gray-300'>Description</th>
      <th className='border text-zinc-600 border-gray-300'>Purpose</th>
      <th className='border text-zinc-600 border-gray-300'>Action</th>
    </tr>
  </thead>
</table>
    </>
  )
}

export default ListExpence