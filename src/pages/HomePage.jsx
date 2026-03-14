import { useSelector, useDispatch } from "react-redux"
import { useEffect, useState } from 'react'
import { fetchProducts } from '../store/productSlice'
import ProductCard from "../components/ProductCard"

export default function HomePage() {
    const [searchValue, setSearchValue] = useState("")

    const handleChange = (e) => {
        setSearchValue(e.target.value)
    }

    const products = useSelector(state => state.products.productsList)
    const loading = useSelector(state => state.products.loading)
    const error = useSelector(state => state.products.error)

    const filteredProducts = products.filter(product => {
        if (!searchValue.trim()) {
            return products
        }
        return product.name.toLowerCase().includes(searchValue.toLowerCase())
    })

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200 border-t-indigo-600 shadow-xl shadow-indigo-500/20" />
                <p className="mt-6 text-slate-600 font-semibold animate-pulse text-lg">Chargement des produits...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-red-50/30 to-orange-50/20 p-6">
                <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl shadow-red-500/20 border border-red-200 text-center hover:shadow-red-500/30 transition-shadow duration-300">
                    <div className="text-red-500 text-5xl mb-4 animate-bounce">⚠️</div>
                    <p className="text-slate-800 font-bold text-lg leading-tight">{error}</p>
                    <button
                        onClick={() => dispatch(fetchProducts())}
                        className="mt-6 w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-2xl transition-all shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:scale-105 active:scale-95"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/10 pt-28 pb-20">
            <div className="container mx-auto px-6 max-w-7xl">

                <div className="max-w-xl mx-auto mb-16">
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="search"
                            className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1 group-focus-within:text-indigo-600 transition-colors"
                        >
                            Search
                        </label>
                        <div className="relative group">
                            <input
                                id="search"
                                type="text"
                                value={searchValue}
                                onChange={handleChange}
                                name="searchValue"
                                placeholder="Rechercher un article..."
                                className="w-full px-6 py-4 bg-white border-2 border-slate-200 rounded-2xl text-slate-800 placeholder:text-slate-400 shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:shadow-xl focus:shadow-indigo-500/10 transition-all duration-300 hover:border-slate-300"
                            />
                            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl grayscale group-focus-within:grayscale-0 group-focus-within:scale-110 transition-all duration-300">
                                🔍
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={product.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 animate-fade-in">
                        <div className="text-6xl mb-4 opacity-50">🔍</div>
                        <p className="text-slate-500 text-xl font-semibold">Aucun produit trouvé pour "{searchValue}"</p>
                        <p className="text-slate-400 text-sm mt-2">Essayez une autre recherche</p>
                    </div>
                )}
            </div>
        </div>
    )
}
