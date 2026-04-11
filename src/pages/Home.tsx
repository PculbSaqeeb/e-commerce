import React, { useEffect, useState } from 'react';
import { Product, Category } from '../types/product';
import { productService } from '../services/productService';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductSkeleton, CategorySkeleton, TitleSkeleton } from '../components/SkeletonLoaders';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalItems, setTotalItems] = useState<number>(0);

  const [searchParams, setSearchParams] = useSearchParams();
  
  const currentCategorySlug = searchParams.get('category'); 
  const currentSort = searchParams.get('sort') || 'default';
  const currentPage = parseInt(searchParams.get('page') || '1');
  const ITEMS_PER_PAGE = 9;

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const data = await productService.getCategories();
        const categoriesWithSlugs = data.slice(0, 7).map(cat => ({
          ...cat,
          slug: cat.slug || slugify(cat.name)
        }));
        setCategories(categoriesWithSlugs);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (categories.length === 0 && currentCategorySlug) return;

      try {
        setLoading(true);
        
        // Find category ID from slug
        let categoryId: number | undefined = undefined;
        if (currentCategorySlug) {
          const matchedCategory = categories.find(c => c.slug === currentCategorySlug);
          categoryId = matchedCategory?.id;
        }

        const count = await productService.getProductsCount(categoryId);
        setTotalItems(count);

        const offset = (currentPage - 1) * ITEMS_PER_PAGE;

        const data = await productService.getProducts(categoryId, offset, ITEMS_PER_PAGE);
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError('Something went wrong while fetching products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentCategorySlug, categories, currentPage]); 

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (value === 'default') {
      newParams.delete('sort');
    } else {
      newParams.set('sort', value);
    }
    setSearchParams(newParams);
  };

  const handleCategoryClick = (category: Category | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === null) {
      newParams.delete('category');
    } else {
      newParams.set('category', category.slug || slugify(category.name));
    }
    // Always reset to page 1 when category changes
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1) return;
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);

    // Scroll specifically to the product section start
    const section = document.getElementById('shop-main');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (currentSort === 'price-low') return a.price - b.price;
    if (currentSort === 'price-high') return b.price - a.price;
    return 0; 
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="relative text-white min-h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/banner-image.webp" 
            alt="Banner-image"
            fetchPriority="high"
            loading="eager" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 dark:from-blue-950/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-md">
              Welcome to E-Shop
            </h1>
            <p className="text-lg sm:text-xl opacity-90 mb-10 max-w-lg mx-auto leading-relaxed">
              Find the best products at the best prices. Discover our curated collection of high-quality items.
            </p>
            <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl active:scale-95">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <main id="shop-main" className="max-w-7xl mx-auto py-12 px-4">
        {/* Filter & Sort Bar */}
        <div className="bg-white dark:bg-gray-900 p-4 rounded-3xl shadow-sm border dark:border-gray-800 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
          {/* Categories */}
          {categoriesLoading ? (
            <CategorySkeleton />
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <button 
                onClick={() => handleCategoryClick(null)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  !currentCategorySlug 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    currentCategorySlug === (cat.slug || slugify(cat.name)) 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3 min-w-[200px]">
            <label 
              htmlFor="sort-select"
              className="text-gray-500 dark:text-gray-400 font-bold text-sm whitespace-nowrap flex items-center gap-1 cursor-pointer"
            >
              <Filter size={16} /> Sort by:
            </label>
            <select 
              id="sort-select"
              value={currentSort}
              onChange={handleSortChange}
              className="bg-gray-50 dark:bg-gray-800 border-none rounded-xl px-4 py-2 text-sm font-bold text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-blue-600 cursor-pointer w-full transition-colors"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mb-8 border-l-4 border-blue-600 pl-4 min-h-[40px] flex items-center">
          {categoriesLoading && currentCategorySlug ? (
            <TitleSkeleton />
          ) : (
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              {currentCategorySlug 
                ? categories.find(c => (c.slug || slugify(c.name)) === currentCategorySlug)?.name 
                : 'Featured Products'
              }
            </h2>
          )}
        </div>
        
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10">
            {[...Array(9)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 p-4 rounded-lg text-center my-8 shadow-sm">
             {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {sortedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border dark:border-gray-800">
                <p className="text-xl text-gray-400 dark:text-gray-500 font-bold">No products found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {sortedProducts.map((product) => (
                  <div key={product.id} className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border dark:border-gray-800 flex flex-col group hover:shadow-xl dark:hover:shadow-blue-900/20 transition-all duration-300">
                    <Link to={`/product/${product.id}`} className="w-full h-64 bg-gray-50 dark:bg-gray-800 mb-4 rounded-2xl overflow-hidden block">
                      <img 
                        src={product.images[0]} 
                        alt={product.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 dark:opacity-90"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/fallback-image.png';
                        }}
                      />
                    </Link>
                    <div className="flex-grow">
                      <Link to={`/product/${product.id}`} className="block">
                        <h3 className="text-xl font-bold mb-2 truncate text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 text-sm leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t dark:border-gray-800">
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        ${product.price}
                      </span>
                      <Link 
                        to={`/product/${product.id}`} 
                        className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
                      >
                        VIEW DETAILS
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalItems > ITEMS_PER_PAGE && (
              <div className="mt-16 flex flex-wrap justify-center items-center gap-3 sm:gap-4 pb-10">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-3 rounded-2xl border dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                  aria-label="Previous Page"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  {(() => {
                    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
                    const pages = [];
                    const halfVisible = 1; // Number of neighbors to show around current page

                    for (let i = 1; i <= totalPages; i++) {
                      // Always show first and last page
                      // Always show current page and its immediate neighbors
                      if (
                        i === 1 || 
                        i === totalPages || 
                        (i >= currentPage - halfVisible && i <= currentPage + halfVisible)
                      ) {
                        pages.push(
                          <button
                            key={i}
                            onClick={() => handlePageChange(i)}
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl font-bold transition-all text-sm sm:text-base border ${
                              currentPage === i
                                ? 'bg-blue-600 text-white shadow-md border-blue-600'
                                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'
                            }`}
                          >
                            {i}
                          </button>
                        );
                      } else if (
                        i === currentPage - halfVisible - 1 || 
                        i === currentPage + halfVisible + 1
                      ) {
                        // Add ellipsis
                        pages.push(
                          <span key={`ellipsis-${i}`} className="text-gray-400 dark:text-gray-600 px-1 font-bold">
                            ...
                          </span>
                        );
                      }
                    }
                    return pages;
                  })()}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= Math.ceil(totalItems / ITEMS_PER_PAGE)}
                  className="p-3 rounded-2xl border dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
                  aria-label="Next Page"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
