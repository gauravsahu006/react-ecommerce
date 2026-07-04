import { Search } from 'lucide-react'
import React from 'react'


const SearchFilter = ({search,setSearch}) => {

  return (
    <div className="p-5 bg-gray-900 rounded-2xl border border-gray-800 h-full">


      <div className=" flex items-center border border-gray-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800">

        <Search className="w-5h-5 text-orange-500ml-4 "/>

        <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder="Search high-performance product by name or feature..." className="w-full p-4 outline-none text-white bg-transparent placeholder:text-gray-500 text-base font-medium"/>

      </div>

    </div>
  )
}

export default SearchFilter