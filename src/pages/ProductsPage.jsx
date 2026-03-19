import { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
  setFiltered,
} from "../redux/productsSlice";
import { addItem } from "../redux/cartSlice";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { all, filtered, categories, loading, error } = useSelector(
    (state) => state.products,
  );
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filteredWithSearch = useMemo(() => {
    let list = filtered.length ? filtered : all;
    if (query.trim()) {
      const lower = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower),
      );
    }
    return list;
  }, [all, filtered, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredWithSearch.length / perPage),
  );
  const pageItems = filteredWithSearch.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );

  const onCategory = (category) => {
    if (category === "all") {
      dispatch(setFiltered(all));
    } else {
      dispatch(fetchProductsByCategory(category));
    }
    setCurrentPage(1);
  };

  const onAdd = (product) => {
    dispatch(
      addItem({
        productId: product.id,
        quantity: 1,
        title: product.title,
        price: product.price,
        image: product.image,
      }),
    );
  };

  return (
    <main className="bg-slate-100 min-h-[calc(100vh-64px)] py-4 px-3 md:px-6">
      <div className="mx-auto w-full max-w-5xl space-y-4">
        <div className="rounded-xl bg-white px-4 py-3 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">All Products</h1>
            <p className="text-slate-500">Browse and add to cart.</p>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full md:w-72 rounded-md border border-slate-300 px-3 py-2"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategory("all")}
            className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium hover:bg-slate-50"
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onCategory(c)}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium hover:bg-slate-50"
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <p className="text-slate-600">Loading products...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pageItems.map((product) => (
            <ProductCard onAdd={onAdd} key={product.id} product={product} />
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-sm">
          <button
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="rounded-md bg-slate-800 px-3 py-1 text-white disabled:opacity-50"
          >
            Previous
          </button>
          <span>
            Page {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="rounded-md bg-slate-800 px-3 py-1 text-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
