import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/productsSlice";
import { addItem } from "../redux/cartSlice";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (id) dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAdd = () => {
    if (!selected) return;
    dispatch(
      addItem({
        productId: selected.id,
        quantity: 1,
        title: selected.title,
        price: selected.price,
        image: selected.image,
      }),
    );
  };

  if (loading)
    return (
      <main className="page">
        <p>Loading product...</p>
      </main>
    );
  if (error)
    return (
      <main className="page">
        <p className="error">{error}</p>
      </main>
    );
  if (!selected)
    return (
      <main className="page">
        <p>Product not found.</p>
      </main>
    );

  return (
    <main className="bg-slate-100 min-h-[calc(100vh-64px)] py-5 px-3">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-4 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 flex items-center justify-center">
            <img
              src={
                selected.image ||
                "https://via.placeholder.com/320x280?text=No+Image"
              }
              alt={selected.title}
              className="h-72 w-full object-contain"
              onError={(e) => {
                if (
                  e.currentTarget.src !==
                  "https://via.placeholder.com/320x280?text=No+Image"
                ) {
                  e.currentTarget.src =
                    "https://via.placeholder.com/320x280?text=No+Image";
                }
              }}
            />
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              {selected.category}
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              {selected.title}
            </h1>
            <p className="text-slate-700">{selected.description}</p>
            <div className="text-2xl font-bold text-cyan-700">
              ${selected.price.toFixed(2)}
            </div>
            <button
              onClick={handleAdd}
              className="rounded-md bg-cyan-600 px-4 py-2 text-white font-semibold hover:bg-cyan-500"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
