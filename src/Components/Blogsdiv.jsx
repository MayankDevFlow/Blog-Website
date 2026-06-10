import React, { useEffect, useState } from 'react'
import Blogcard from './Blogcard'

const Blogsdiv = () => {

  const [data, setData] = useState("")
  // console.log(data);
  
   useEffect(() => {
    const fn = async () => {
       const fetchdata = await fetch("http://localhost:1337/api/blogs");
        const res = await fetchdata.json();
        console.log(res.data);
    };
    fn();    
  }, []);
  return (
    <div className='h-[90vh] flex items-center flex-wrap justify-around  w-full bg-gray-600'>
     {/* {data.map((val)=>{
       <Blogcard data={val}/>
     })} */}
      
    </div>
  )
}

export default Blogsdiv
