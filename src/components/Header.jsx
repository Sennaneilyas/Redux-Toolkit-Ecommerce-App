import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
    const items = useSelector(state => state.cart.items);
    const total = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-center px-4 backdrop-blur-sm bg-gradient-to-b from-white/80 to-transparent">
            <nav className="flex items-center justify-between gap-8 px-8 h-14 bg-white/90 backdrop-blur-md border border-slate-200/60 rounded-full shadow-xl shadow-indigo-500/10 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300">

                <Link
                    to="/"
                    className="text-base font-semibold text-slate-600 hover:text-indigo-600 hover:scale-110 transition-all duration-300 active:scale-95"
                >
                    Home
                </Link>

                <Link
                    to="/cart"
                    className="flex items-center gap-2 text-base font-semibold text-slate-600 hover:text-indigo-600 hover:scale-105 transition-all duration-300 active:scale-95 group"
                >
                    <span className="relative">
                        Cart
                        {total > 0 && (
                            <span className="absolute -top-3 -right-3 text-[10px] bg-gradient-to-br from-indigo-500 to-indigo-700 text-white px-1.5 py-0.5 rounded-full shadow-lg shadow-indigo-500/50 animate-pulse font-bold min-w-[18px] text-center">
                                {total}
                            </span>
                        )}
                    </span>

                    <svg
                        xmlns="http://www.w3.org"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                </Link>

            </nav>
        </header>
    );
}
