import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Dashboard from "../pages/Dashboard";
import Analytics from "../pages/Analytics";
import AIAdvisor from "../pages/AIAdvisor";
import Benchmark from "../pages/Benchmark";
import Inventory from "../pages/Inventory";
import Products from "../pages/Products";
import Financials from "../pages/Financials";
import Stores from "../pages/Stores";
import Login from "../pages/Login";
import Register from "../pages/Register";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path="/"
                        element={
                            <Navigate
                                to="/dashboard"
                                replace
                            />
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/analytics"
                        element={<Analytics />}
                    />

                    <Route
                        path="/ai-advisor"
                        element={<AIAdvisor />}
                    />

                    <Route
                        path="/benchmark"
                        element={<Benchmark />}
                    />

                    <Route
                        path="/inventory"
                        element={<Inventory />}
                    />

                    <Route
                        path="/products"
                        element={<Products />}
                    />

                    <Route
                        path="/financials"
                        element={<Financials />}
                    />

                    <Route
                        path="/stores"
                        element={<Stores />}
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}