import { useSelector, useDispatch } from "react-redux";
import {
  removeItem,
  clearCart,
  createCart,
  deleteCart,
} from "../redux/cartSlice";
import { useMemo } from "react";


export default function CartPage() {
  const dispatch = useDispatch();
  const { items, cartId } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const saveCart = () => {
    if (!user) return;
    dispatch(
      createCart({
        userId: user.id || 1,
        products: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      }),
    );
  };

  const clearAll = () => {
    dispatch(clearCart());
    if (cartId) dispatch(deleteCart(cartId));
  };

  return (
    <main className="bg-slate-100 min-h-[calc(100vh-64px)] py-5 px-3">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">Cart</h1>
          <span className="text-slate-500">{items.length} item(s)</span>
        </div>
        {items.length === 0 ? (
          <p className="text-slate-600">No items in cart yet.</p>
        ) : (
          <>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 p-3"
                >
                  <img
                    src={
                      item.image ||
                      "https://via.placeholder.com/80x80?text=No+Image"
                    }
                    alt={item.title}
                    className="h-20 w-20 rounded-md object-contain"
                    onError={(e) => {
                      if (
                        e.currentTarget.src !==
                        "https://via.placeholder.com/80x80?text=No+Image"
                      ) {
                        e.currentTarget.src =
                          "https://via.placeholder.com/80x80?text=No+Image";
                      }
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Qty: {item.quantity}
                    </p>
                    <p className="text-sm text-slate-600">
                      Price: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(removeItem(item.productId))}
                    className="rounded-md bg-slate-200 px-2 py-1 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <p className="text-lg font-semibold">
                Total: ${total.toFixed(2)}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={saveCart}
                  className="rounded-md bg-cyan-600 px-3 py-1.5 text-white"
                >
                  Save Cart
                </button>
                <button
                  onClick={clearAll}
                  className="rounded-md bg-red-600 px-3 py-1.5 text-white"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
