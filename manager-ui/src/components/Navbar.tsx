export default function Navbar() {
    return (
        <div className="h-14 bg-white shadow flex items-center justify-between px-4">
            <h1 className="font-bold text-lg">Manager UI</h1>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Hello, Quằn Cafe</span>
                <button className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600 text-sm">
                    Đăng xuất
                </button>
            </div>
        </div>
    );
}