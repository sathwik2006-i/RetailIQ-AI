import { useState } from "react";

import {
    Building2,
    CheckCircle,
} from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useUploadStatement } from "../../hooks/useSales";

export default function FinancialStatementUploadCard() {

    const { selectedStore } = useStore();

    const upload = useUploadStatement();

    const [file, setFile] =
        useState<File | null>(null);

    const [result, setResult] =
        useState<any>(null);

    async function handleUpload() {

        if (!selectedStore || !file) {

            return;

        }

        const response =
            await upload.mutateAsync({

                storeId:
                    selectedStore.id,

                file,

            });

        setResult(response);

        setFile(null);

    }

    return (

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-2xl font-bold text-white">

                🏦 Upload Financial Statement

            </h2>

            <p className="mt-2 text-slate-400">

                Upload your bank statement (.csv or Excel).

            </p>

            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">

                <label
                    htmlFor="statement-upload"
                    className="flex h-40 w-full max-w-xl cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-600 bg-slate-800 transition hover:border-blue-500 hover:bg-slate-700"
                >

                    <div className="text-center">

                        {file ? (

                            <CheckCircle
                                size={32}
                                className="mx-auto mb-3 text-emerald-400"
                            />

                        ) : (

                            <Building2
                                size={32}
                                className="mx-auto mb-3 text-blue-400"
                            />

                        )}

                        <p
                            className={`font-semibold ${
                                file
                                    ? "text-emerald-400"
                                    : "text-white"
                            }`}
                        >

                            {file
                                ? file.name
                                : "Choose Statement"}

                        </p>

                        <p className="mt-2 text-sm text-slate-400">

                            CSV / XLSX

                        </p>

                    </div>

                </label>

                <input

                    id="statement-upload"

                    type="file"

                    accept=".csv,.xlsx,.xls"

                    className="hidden"

                    onChange={(e) =>

                        setFile(

                            e.target.files?.[0] ??

                            null

                        )

                    }

                />

                <button

                    disabled={
                        !file ||
                        upload.isPending
                    }

                    onClick={handleUpload}

                    className="rounded-xl bg-blue-500 px-6 py-4 font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"

                >

                    {upload.isPending

                        ? "Uploading..."

                        : "Upload"}

                </button>

            </div>

            {result && (

                <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/10 p-5">

                    <div className="flex items-center gap-2">

                        <CheckCircle
                            size={20}
                            className="text-emerald-400"
                        />

                        <h3 className="font-semibold text-white">

                            Statement Imported Successfully

                        </h3>

                    </div>

                    <div className="mt-5 grid gap-6 md:grid-cols-4">

                        <div>

                            <p className="text-sm text-slate-400">

                                Transactions

                            </p>

                            <p className="text-2xl font-bold text-white">

                                {result.transaction_count}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-400">

                                Credits

                            </p>

                            <p className="text-2xl font-bold text-emerald-400">

                                ₹{result.total_credit}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-400">

                                Debits

                            </p>

                            <p className="text-2xl font-bold text-red-400">

                                ₹{result.total_debit}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-400">

                                Status

                            </p>

                            <p className="text-2xl font-bold text-cyan-400">

                                {result.upload_status}

                            </p>

                        </div>

                    </div>

                </div>

            )}

        </section>

    );

}