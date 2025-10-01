import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Catalog.css';
import { phoneProducts, laptopProducts } from './data/products';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero'; // 👉 1. Import Hero component
import { FaStar, FaRegStar } from 'react-icons/fa';

// Gộp tất cả sản phẩm và thêm thuộc tính category
const allProductsRaw = [
  ...phoneProducts.map(p => ({ ...p, category: 'Điện thoại' })),
  ...laptopProducts.map(p => ({ ...p, category: 'Laptop' })),
];

const CATEGORIES = ['Tất cả', 'Điện thoại', 'Laptop'];
const PAGE_SIZE = 20;

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'Tất cả';

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('Mới Nhất');

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [filterRange, setFilterRange] = useState({ min: null, max: null });

  const [ratingFilter, setRatingFilter] = useState(null);

  // Lọc sản phẩm
  const filtered = useMemo(() => {
    let list =
      selectedCategory === 'Tất cả'
        ? allProductsRaw
        : allProductsRaw.filter((p) => p.category === selectedCategory);

    if (filterRange.min !== null && filterRange.max !== null) {
      list = list.filter(
        (p) => p.price >= filterRange.min && p.price <= filterRange.max
      );
    }

    // THAY ĐỔI LOGIC LỌC: chỉ lấy sản phẩm có rating bằng chính xác giá trị filter
    if (ratingFilter) {
      list = list.filter((p) => (p.rating || 0) === ratingFilter);
    }

    return list;
  }, [selectedCategory, filterRange, ratingFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const jump = (p) => {
    const next = Math.min(totalPages, Math.max(1, p));
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyPriceFilter = () => {
    const min = minPrice ? parseInt(minPrice) : 0;
    const max = maxPrice ? parseInt(maxPrice) : Number.MAX_SAFE_INTEGER;
    setFilterRange({ min, max });
    setPage(1);
  };

  const handleCategorySelect = (category) => {
    const newParams = {};
    if (category !== 'Tất cả') {
      newParams.category = category;
    }
    setSearchParams(newParams);
    setPage(1);
  };

  // THAY ĐỔI LOGIC KHI CLICK SAO: nếu click lại sao đang chọn thì bỏ lọc
  const handleRatingSelect = (star) => {
    if (ratingFilter === star) {
      setRatingFilter(null); // Bỏ lọc nếu chọn lại
    } else {
      setRatingFilter(star); // Lọc theo sao mới
    }
    setPage(1);
  };

  return (
    <div className="catalog-app">
      <Header />
      <Hero /> {/* 👉 2. Thêm Hero component vào đây */}

      <div className="container catalog-layout">
        <aside className="catalog-sidebar">
          <div className="sidebar-block">
            <div className="sidebar-title">Tất cả danh mục</div>
            <ul className="category-list">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button
                    className={`${c === selectedCategory ? 'active' : ''}`}
                    onClick={() => handleCategorySelect(c)}
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-block">
            <div className="filter-title">Bộ lọc tìm kiếm</div>
            <div className="price-filter">
              <input
                placeholder="₫ TỪ"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <span>-</span>
              <input
                placeholder="₫ ĐẾN"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
            <button className="apply-btn" onClick={applyPriceFilter}>
              Áp dụng
            </button>
          </div>

          {/* 👉 Mục Đánh giá */}
          <div className="sidebar-block">
            <div className="filter-title">Đánh giá</div>
            {/* THAY ĐỔI: Thêm 1 sao và bỏ chữ "Trở lên" */}
            {[5, 4, 3, 2, 1].map((star) => (
              <div
                key={star}
                className={`rating-row ${ratingFilter === star ? 'selected' : ''}`}
                onClick={() => handleRatingSelect(star)}
              >
                {[...Array(5)].map((_, i) =>
                  i < star ? (
                    <FaStar key={i} className="star-icon" />
                  ) : (
                    <FaRegStar key={i} className="star-icon empty" />
                  )
                )}
              </div>
            ))}
          </div>
        </aside>

        <main className="catalog-main">
          <div className="toolbar">
            <div className="toolbar-left">
              <button
                className={`btn ${sort === 'Mới Nhất' ? 'active' : ''}`}
                onClick={() => setSort('Mới Nhất')}
              >
                Mới nhất
              </button>
              <button
                className={`btn ${sort === 'Bán Chạy' ? 'active' : ''}`}
                onClick={() => setSort('Bán Chạy')}
              >
                Bán chạy
              </button>
              <select
                className="select-price"
                onChange={() => setSort('Giá')}
              >
                <option>Giá</option>
                <option>Thấp đến Cao</option>
                <option>Cao đến Thấp</option>
              </select>
            </div>

            <div className="toolbar-right">
              <span className="page">{page}/{totalPages}</span>
              <button
                className="page-btn"
                disabled={page <= 1}
                onClick={() => jump(page - 1)}
              >
                <i className="fa-solid fa-angle-left"></i>
              </button>
              <button
                className="page-btn"
                disabled={page >= totalPages}
                onClick={() => jump(page + 1)}
              >
                <i className="fa-solid fa-angle-right"></i>
              </button>
            </div>
          </div>

          <div className="product-grid">
            {pageItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="pagination">
            <button onClick={() => jump(page - 1)} disabled={page <= 1}>
              Prev
            </button>
            {Array.from({ length: totalPages }).slice(0, 5).map((_, i) => {
              const idx = i + 1;
              return (
                <button
                  key={idx}
                  className={idx === page ? 'active' : ''}
                  onClick={() => jump(idx)}
                >
                  {idx}
                </button>
              );
            })}
            <button onClick={() => jump(page + 1)} disabled={page >= totalPages}>
              Next
            </button>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}