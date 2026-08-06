import { useState } from "react";
import {
    Link,
    Navigate,
} from "react-router-dom";
import {
    Building2,
    Loader2,
    Lock,
    Mail,
    User,
} from "lucide-react";

import { register } from "../../services/auth.service";
import { useAuth } from "../../contexts/AuthContext";

export default function Register() {

    const { user } = useAuth();

    const [organizationName, setOrganizationName] =
        useState("");

    const [fullName, setFullName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState(false);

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

        setError("");

        if (password !== confirmPassword) {

            setError(
                "Passwords do not match."
            );

            return;

        }

        setLoading(true);

        try {

            await register({

                organization_name:
                    organizationName,

                full_name:
                    fullName,

                email,

                password,

            });

            setSuccess(true);

        } catch (err: any) {

            setError(

                err?.response?.data?.detail ??

                "Registration failed."

            );

        } finally {

            setLoading(false);

        }

    }

    if (success) {

        return (

            <Navigate

                to="/login"

                replace

            />

        );

    }

    return (

        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">

            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-10 shadow-2xl">

                <div className="mb-10 text-center">

                    <div className="mb-5 flex justify-center">

                        <div className="rounded-full bg-emerald-500/10 p-4">

                            <Building2
                                size={32}
                                className="text-emerald-400"
                            />

                        </div>

                    </div>

                    <h1 className="text-4xl font-bold text-emerald-400">

                        RetailIQ AI

                    </h1>

                    <p className="mt-3 text-slate-400">

                        Create your account

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <div className="relative">

                        <Building2
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            value={organizationName}

                            onChange={(e) =>

                                setOrganizationName(

                                    e.target.value

                                )

                            }

                            placeholder="Organization Name"

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"

                        />

                    </div>

                    <div className="relative">

                        <User
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            value={fullName}

                            onChange={(e) =>

                                setFullName(

                                    e.target.value

                                )

                            }

                            placeholder="Full Name"

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"

                        />

                    </div>

                    <div className="relative">

                        <Mail
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            type="email"

                            value={email}

                            onChange={(e) =>

                                setEmail(

                                    e.target.value

                                )

                            }

                            placeholder="Email"

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"

                        />

                    </div>

                    <div className="relative">

                        <Lock
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            type="password"

                            value={password}

                            onChange={(e) =>

                                setPassword(

                                    e.target.value

                                )

                            }

                            placeholder="Password"

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"

                        />

                    </div>

                    <div className="relative">

                        <Lock
                            size={18}
                            className="absolute left-4 top-3.5 text-slate-500"
                        />

                        <input

                            required

                            type="password"

                            value={confirmPassword}

                            onChange={(e) =>

                                setConfirmPassword(

                                    e.target.value

                                )

                            }

                            placeholder="Confirm Password"

                            className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-emerald-500"

                        />

                    </div>

                    {error && (

                        <div className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">

                            {error}

                        </div>

                    )}

                    <button

                        disabled={loading}

                        className="flex w-full items-center justify-center rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-50"

                    >

                        {loading ? (

                            <>

                                <Loader2
                                    size={18}
                                    className="mr-2 animate-spin"
                                />

                                Creating Account...

                            </>

                        ) : (

                            "Create Account"

                        )}

                    </button>

                </form>

                <div className="mt-8 border-t border-slate-800 pt-6">

                    <p className="text-center text-sm text-slate-400">

                        Already have an account?{" "}

                        <Link

                            to="/login"

                            className="font-semibold text-emerald-400 hover:text-emerald-300"

                        >

                            Login

                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}