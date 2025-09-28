export default function DashboardPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
            <div className="grid grid-cols-4 gap-4">
                <div className="bg-white p-4 shadow rounded">Users: 10</div>
                <div className="bg-white p-4 shadow rounded">Products: 25</div>
                <div className="bg-white p-4 shadow rounded">Sales Today: 12</div>
                <div className="bg-white p-4 shadow rounded">Stock Items: 120</div>
            </div>
        </div>
    );
}