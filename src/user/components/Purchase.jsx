
import React, { useEffect, useState } from 'react'
import { getPurchasedBooksAPI } from '../../services/allAPI'

function Purchase() {
  const [purchasedBooks, setPurchasedBooks] = useState([])

  const getPurchasedBooks = async () => {
    const result = await getPurchasedBooksAPI()
    setPurchasedBooks(result.data)
  }

  useEffect(() => {
    getPurchasedBooks()
  }, [])

  return (
    <div>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate purchase books */}
        {purchasedBooks.length > 0 ? purchasedBooks.map(book => (
          <div className='p-5 rounded mt-4 bg-gray-100' key={book._id}>
            <div className='md:grid items-center grid-cols-[3fr_1fr]'>
              <div className='px-4'>
                <h1 className='text-2xl'>{book.title}</h1>
                <h2 className='text-xl'>{book.author}</h2>
                <h3 className='text-lg text-blue-500'>₹ {book.price}</h3>
                <p className='text-justify mt-5'>
                  <span className='font-semibold'>Abstract: </span>{book.abstract}
                </p>

                {/* status images */}
                <div className='flex mt-3'>
                  <img width={'120px'} height={'120px'}
                    src='https://static.vecteezy.com/system/resources/previews/047/415/760/non_2x/purchase-line-filled-slip-icon-vector.jpg'
                    alt='purchase' />
                </div>
              </div>

              <div className='px-4 mt-4 md:mt-0'>
                <img className='w-full' src={book.imageURL} alt={book.title} />
              </div>
            </div>
          </div>
        )) : <p>No purchased books yet.</p>}
      </div>
    </div>
  )
}

export default Purchase
