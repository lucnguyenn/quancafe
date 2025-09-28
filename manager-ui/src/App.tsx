import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import UserList from "./pages/Users/UserList";
import UserForm from "./pages/Users/UserForm";

function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<DashboardPage />} />

            {/* Users */}
            <Route path="users" element={<UserList />} />
            <Route path="users/new" element={<UserForm />} />
            <Route path="users/edit/:id" element={<UserForm />} />
          </Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
