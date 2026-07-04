import React, { useState } from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import { initialProducts } from "../data/product";

const ProductList = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filteredProducts = initialProducts
    .filter((product) => {
      const categoryMatch = category === "All" || product.category === category;

      const searchText = search.toLowerCase();

      const searchMatch = product.name.toLowerCase().includes(searchText) || product.description.toLowerCase().includes(searchText) || product.category.toLowerCase().includes(searchText);

      return categoryMatch && searchMatch;
    })
    .filter((item, index, arr) => arr.findIndex((p) => p.id === item.id) === index)
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="container mx-auto px-4 md:px-8 py-6">

        {/* Search + Sort */}
        <div className="flex flex-col lg:flex-row gap-5 items-stretch mb-8">

          <div className="flex-1">
            <SearchFilter search={search} setSearch={setSearch} />
          </div>

          <div className="lg:w-64">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 h-full flex items-center">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className=" w-full bg-transparent text-white outline-none text-base font-medium cursor-pointer">
                <option value="default" className="bg-gray-900"> Sort By </option>
                <option value="low" className="bg-gray-900">  Price : Low to High </option>
                <option value="high" className="bg-gray-900"> Price : High to Low </option>
                <option value="az" className="bg-gray-900"> Name : A-Z </option>
                <option value="za" className="bg-gray-900"> Name : Z-A </option>
              </select>
            </div>
          </div>

        </div>

        {/* Category */}
        <CategoryFilter activeCategory={category} setActiveCategory={setCategory}/>

        {/* Heading */}
        <div className="flex justify-between items-center mt-10 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-white"> Featured Gear </h1>

            <p className="text-gray-400 mt-2"> {filteredProducts.length} Products Available </p>
          </div>

        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold text-white"> No Product Found </h2>

            <p className="text-gray-400 mt-3"> Try another search or category. </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductList;