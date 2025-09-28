import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="w-64 bg-white shadow h-full flex flex-col">
            <div className="h-14 flex items-center justify-center font-bold border-b">
                POS Manager
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <Link
                    to="/"
                    className="block px-3 py-2 rounded hover:bg-gray-100 font-medium"
                    >
                    Dashboard
                </Link>
                <Link
                    to="/users"
                    className="block px-3 py-2 rounded hover:bg-gray-100 font-medium"
                    >
                    Users
                </Link>
                <Link
                    to="/products"
                    className="block px-3 py-2 rounded hover:bg-gray-100 font-medium"
                    >
                    Products
                </Link>
                <Link
                    to="/sales"
                    className="block px-3 py-2 rounded hover:bg-gray-100 font-medium"
                    >
                    Sales
                </Link>
                <Link
                    to="/stocks"
                    className="block px-3 py-2 rounded hover:bg-gray-100 font-medium"
                    >
                    Stocks
                </Link>
            </nav>
        </div>
    );
}