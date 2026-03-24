import { useMemo, useState } from 'react';
import Dropdown from './Dropdown';
import ProductCard from './ProductCard';
import SearchBox from './SearchBox';

const sortList = ['Popularity', 'Price Low to High', 'Price High to Low'];

export default function ProductListings({ products = [] }) {
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('Popularity');

  const handleSearchChange = (searchTerm) => {
    setSearchText(searchTerm);
  };

  const handleSortChange = (selectedSortBy) => {
    setSortBy(selectedSortBy);
  };

  const sortedAndFilteredProducts = useMemo(() => {
    const filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.description.toLowerCase().includes(searchText.toLowerCase()),
    );

    return filteredProducts.sort((productA, productB) => {
      switch (sortBy) {
        case 'Price Low to High':
          return parseFloat(productA.price) - parseFloat(productB.price);
        case 'Price High to Low':
          return parseFloat(productB.price) - parseFloat(productA.price);
        case 'Popularity':
        default:
          return parseInt(productB.popularity) - parseInt(productA.popularity);
      }
    });
  }, [products, searchText, sortBy]);

  if (!sortedAndFilteredProducts.length) {
    return (
      <p className="text-center font-primary font-bold text-lg text-primary dark:text-light">
        No products found.
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12">
        <SearchBox
          label="Search"
          placeholder="Search products..."
          value={searchText}
          onChange={handleSearchChange}
        />
        <Dropdown
          label="Sort by"
          options={sortList}
          value={sortBy}
          onChange={handleSortChange}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-6 py-12">
        {sortedAndFilteredProducts.map((product) => (
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>
    </div>
  );
}
