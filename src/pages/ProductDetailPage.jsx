import { useParams, Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useState } from "react"
import { addItem } from "../store/cartSlice"

export default function ProductDetailPage() {
    const [quantity, setQuantity] = useState(1)

    const { productId } = useParams()
    const product = useSelector(
        state => state.products.productsList[productId - 1]
    )

    const dispatch = useDispatch()

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/10 pt-28 pb-20">
            <div className="container mx-auto px-6">
                <div className="mx-auto max-w-2xl rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-2xl shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-shadow duration-300">

                    <div className="relative overflow-hidden rounded-2xl mb-6 group">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-80 w-full rounded-2xl object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 hover:text-indigo-600 transition-colors">
                        {product.name}
                    </h2>

                    <p className="mt-3 text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        ${product.price}
                    </p>

                    <p className="mt-4 text-gray-600 leading-relaxed text-base">
                        {product.description}
                    </p>

                    <div className="mt-8 flex items-center gap-4">
                        <button
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-300 text-xl font-bold hover:bg-red-50 hover:border-red-400 hover:text-red-600 transition-all hover:scale-110 active:scale-95 shadow-sm"
                        >
                            −
                        </button>

                        <span className="min-w-[3rem] text-center text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            {quantity}
                        </span>

                        <button
                            onClick={() => setQuantity(q => q + 1)}
                            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-300 text-xl font-bold hover:bg-green-50 hover:border-green-400 hover:text-green-600 transition-all hover:scale-110 active:scale-95 shadow-sm"
                        >
                            +
                        </button>
                    </div>

                    <button
                        onClick={() => dispatch(addItem({ ...product, quantity }))}
                        className="mt-8 w-full rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4 text-white text-lg font-bold hover:from-green-700 hover:to-emerald-700 transition-all shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/40 hover:scale-105 active:scale-95"
                    >
                        Add to cart 🛒
                    </button>

                    <Link
                        to="/"
                        className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-indigo-600 hover:text-indigo-700 hover:gap-3 transition-all group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span>Back</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}
