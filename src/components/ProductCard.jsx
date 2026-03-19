import { Link } from "react-router-dom";
export default function ProductCard({ product, onAdd }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
      <div className="h-44 bg-slate-50 flex items-center justify-center p-2 overflow-hidden">
        <img
          src={
            product.image || "https://via.placeholder.com/260x200?text=No+Image"
          }
          alt={product.title}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            if (
              e.currentTarget.src !==
              "https://via.placeholder.com/260x200?text=No+Image"
            ) {
              e.currentTarget.src =
                "https://via.placeholder.com/260x200?text=No+Image";
            }
          }}
        />
      </div>
      <div className="p-3 flex flex-col gap-2 flex-1">
        <p className="text-xs uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="font-semibold text-slate-800 hover:text-cyan-600 text-sm line-clamp-2"
        >
          {product.title}
        </Link>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-cyan-700">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => onAdd(product)}
            className="rounded-md bg-cyan-600 hover:bg-cyan-500 text-white px-2 py-1 text-xs"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
