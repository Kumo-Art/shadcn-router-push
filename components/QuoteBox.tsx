"use client"

import { useRouter } from 'next/navigation'
//anytime state is being changed we need to put use client
import React, { useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'

const QuoteBox = () => {

    //this is whats typed in the box
 const [address, setAddress] = useState("")

 //useRouter is a hook, so it goes at the top with useState
 const router = useRouter();


 const handleQuote = (): void => {

    if(address === ""){
        return;
    }

    router.push("/pages/services");
 }


  return (
    <div className='mt-6 flex max-w-md gap-2'>



         <Input 
         value={address}
         onChange={(event) => setAddress(event.target.value)}
         placeholder='Enter street address'
         
          />

          <Button onClick={handleQuote} >Get a quote</Button>
    </div>
  )
}

export default QuoteBox