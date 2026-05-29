import React from 'react';

const FilterBar = ({
  category,
  setCategory,
  search,
  setSearch
}) => {

  return (

    <div className="w-full flex items-center gap-4">

      <input
        type="text"
        placeholder="Tìm  kiếm  đồ  chơi..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          flex-1
          px-4
          py-2
          rounded-xl
          border
          border-gray-200
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="
          px-4
          py-2
          rounded-xl
          border
          border-gray-200
          outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      >
        <option value="all">Tất cả</option>
        <option value="Robot">Robot</option>
        <option value="Barbie">Barbie</option>
        <option value="Lego">Lego</option>
        <option value="Car">Car</option>
      </select>

    </div>
  );
};

export default FilterBar;