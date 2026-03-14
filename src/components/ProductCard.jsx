import { Link } from "react-router-dom"

export default function ProductCard({ product }) {

    return (
        <div className="card max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-md hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-2 transition-all duration-300 group overflow-hidden">
            <div className="relative overflow-hidden rounded-lg">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>

            <p className="mt-3 text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                {product.name}
            </p>

            <p className="mt-1 text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                ${product.price}
            </p>

            <Link
                to={`/products/${product.id}`}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:gap-2 transition-all duration-300 group/link"
            >
                <span>details</span>
                <span className="group-hover/link:translate-x-1 transition-transform duration-300">⇾</span>
            </Link>
        </div>
    )


}