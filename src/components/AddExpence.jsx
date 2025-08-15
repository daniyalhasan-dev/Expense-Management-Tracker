import React, { useState } from 'react'
import { useContext } from 'react'
import { mainContext } from '../context/mainContextAPI'

const AddExpence = () => {

    const [isHide, setIsHide] = useState(true)
    const {allExpence,setAllExpence} = useContext(mainContext)

    const onSubmitHandler = (event)=> {
        try {
            event.preventDefault()
            const formData = new FormData(event.target);
            const price = Number(formData.get('price')) || 0;
            const description = (formData.get('description') || '').trim();
            const purpose = formData.get('purpose') || '';

            if (!description || price <=0 || !purpose ) {
                alert('Fill All Details Properly')
                return
            }

            const exp = {
                price,
                description,
                purpose,
                created_at: new Date(),
                id: Date.now()
            }

            setAllExpence([
                ...allExpence,
                exp
            ])  
            alert('Expence Addad Succesfully')
            event.target.reset()
            setIsHide(true)
            
        } catch (error) {
            console.error(error.message)
        }
    }

  return (
    <>
        <div className='flex justify-end py-3'>
            <button onClick={()=>setIsHide(!isHide)} className='px-3 py-2 bg-indigo-500 rounded text-white cursor-pointer'>{isHide?'Add +': 'Close X' }</button>
        </div>
        {!isHide && <div className="py-5 ">
            <form onSubmit={onSubmitHandler}>
                <div className="mb-3">
                    <label
                    htmlFor="Price">Price (in ruppes)</label>
                    <input 
                    type='number'
                    name='price'
                    id='price'
                    required
                    className="input w-full py-2 px-3 border border-gray-400 rounded outline-none" placeholder="Enter Price" ></input>
                </div>

                <div className="mb-3">
                    <label
                    htmlFor="description">Description</label>
                    <textarea 
                    type='description'
                    required
                    name='description'
                    id='description'
                    className=" w-full py-2 px-3 border border-gray-400 rounded outline-none" placeholder="Enter Description" ></textarea>
                </div>

                <div className="mb-3">
                    <label
                    htmlFor="purpose">Purpose</label>
                    <select className='w-full py-2 px-3 border border-gray-400 rounded outline-none' name="purpose" id="description" required>
                        <option value="expence">Expence</option>
                        <option value="income">Income</option>
                    </select>
                </div>
                <div className="mb-3">
                    <button className=" w-full py-2 bg-indigo-500 rounded-md text-white">Add Expence</button>
                </div>
            </form>
        </div>}
    </>
  )
}

export default AddExpence