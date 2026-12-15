import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Fashion',
  'Electronics',
  'Accessories',
  'Lifestyle',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const activeCategory: 'All' | ProductCategory =
    initialCategoryParam &&
    CATEGORIES.includes(initialCategoryParam as ProductCategory)
      ? (initialCategoryParam as ProductCategory)
      : 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let result = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSortBy('featured');
    handleCategoryChange('All');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[75vh]">
      {/* Page Header */}
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
            Curated Catalog
          </p>
          <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141413]">
              Explore Collection
            </h1>
            <p className="text-sm text-[#5C574F] max-w-md">
              Discover {PRODUCTS.length} thoughtfully engineered essentials
              across Fashion, Electronics, Accessories, and Lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="border-b border-[#E5DFD3] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1.5 bg-[#EFE9DE] p-1 border border-[#E5DFD3]"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#141413] text-[#FAF8F5]'
                        : 'text-[#5C574F] hover:text-[#141413]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search & Price Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#5C574F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products or materials..."
                  aria-label="Search products"
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] placeholder:text-[#8A8378] focus:outline-none focus:border-[#141413]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C574F] hover:text-[#141413] p-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal className="w-4 h-4 text-[#5C574F] absolute left-3.5 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="w-full sm:w-auto pl-10 pr-8 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#5C574F]">
            <p className="tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} items
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
            {(activeCategory !== 'All' ||
              searchQuery.trim() !== '' ||
              sortBy !== 'featured') && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#141413] underline underline-offset-4 hover:text-[#937542] cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#E5DFD3] p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              No matching pieces found
            </h2>
            <p className="mt-2 text-sm text-[#5C574F] max-w-md mx-auto">
              Try adjusting your search query or switching back to all
              categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-2.5 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
