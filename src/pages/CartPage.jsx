import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../store/cartSlice";

export default function CartPage() {
    const items = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/10 pt-28 pb-20">
            <div className="max-w-3xl mx-auto px-6">
                <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Votre Panier</h1>

                {items.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-xl border border-slate-200">
                        <div className="text-6xl mb-4 opacity-50">🛒</div>
                        <p className="text-slate-500 text-xl font-semibold">Le panier est vide</p>
                        <p className="text-slate-400 text-sm mt-2">Ajoutez des produits pour commencer</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {items.map(item => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between p-6 border border-slate-200 rounded-2xl shadow-md bg-white hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all duration-300 group"
                            >
                                <div className="flex-1">
                                    <h3 className="font-semibold text-xl text-slate-800 group-hover:text-indigo-600 transition-colors">{item.name}</h3>
                                    <p className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{item.price} €</p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border-2 border-slate-200 rounded-xl overflow-hidden mx-4 shadow-sm">
                                        <span className="px-4 py-2 bg-gradient-to-r from-slate-50 to-slate-100 text-sm font-bold border-r-2 border-indigo-200 text-slate-700">
                                            Quantity: {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: 1 }))}
                                            className="px-4 py-2 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 text-green-600 font-bold text-lg transition-all hover:scale-110 active:scale-95"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => dispatch(removeItem(item.id))}
                                        className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-sm font-semibold rounded-xl transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
