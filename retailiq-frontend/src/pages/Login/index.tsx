import { useState } from "react";
import {
    Link,
    Navigate,
} from "react-router-dom";
import {
    Loader2,
    Lock,
    Mail,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";

export default function Login() {

    const { loginUser, user } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    if (user) {

        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );

    }

    async function handleSubmit(
        e: React.FormEvent
    ) {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            await loginUser({

                email,

                password,

            });

        } catch {

            setError(
                "Invalid email or password."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">

            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-10 shadow-2xl">

                <div className="mb-10 text-center">

                    <div className="mb-5 flex justify-center">

                        <div className="rounded-full bg-emerald-500/10 p-4">

                            <Lock
                                size={32}
                                className="text-emerald-400"
                            />

                        </div>

                    </div>

                    <h1 className="text-4xl font-bold text-emerald-400">

                        RetailIQ AI

                    </h1>

                    <p className="mt-3 text-slate-400">

                        Smart Retail Analytics Platform

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <div className="relative">

                        <Mail
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            disabled={loading}

                            type="email"

                            placeholder="Email Address"

                            value={email}

                            onChange={(e) =>
                                setEmail(
                                    e.target.value
                                )
                            }

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none transition focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"

                        />

                    </div>

                    <div className="relative">

                        <Lock
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            disabled={loading}

                            type="password"

                            placeholder="Password"

                            value={password}

                            onChange={(e) =>
                                setPassword(
                                    e.target.value
                                )
                            }

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none transition focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"

                        />

                    </div>

                    {error && (

                        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">

                            {error}

                        </div>

                    )}

                    <button

                        type="submit"

                        disabled={loading}

                        className="flex w-full items-center justify-center rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"

                    >

                        {loading ? (

                            <>

                                <Loader2
                                    size={18}
                                    className="mr-2 animate-spin"
                                />

                                Signing In...

                            </>

                        ) : (

                            "Login"

                        )}

                    </button>

                </form>

                <div className="mt-8 border-t border-slate-800 pt-6">

                    <p className="text-center text-sm text-slate-400">

                        Don't have an account?{" "}

                        <Link

                            to="/register"

                            className="font-semibold text-emerald-400 transition hover:text-emerald-300"

                        >

                            Sign Up

                        </Link>

                    </p>

                </div>

                <p className="mt-8 text-center text-xs text-slate-500">

                    © 2026 RetailIQ AI. All rights reserved.

                </p>

            </div>

        </div>

    );

}