import { useState } from "react";
import { Upload, CheckCircle } from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useUploadSales } from "../../hooks/useRetailSales";

export default function SalesUploadCard() {

    const { selectedStore } = useStore();

    const upload = useUploadSales();

    const [file, setFile] = useState<File | null>(null);

    const [result, setResult] = useState<{
        sales_processed: number;
        failed_rows: number;
        missing_products: string[];
    } | null>(null);

    async function handleUpload() {

        if (!selectedStore || !file) {
            return;
        }

        const response = await upload.mutateAsync({

            storeId: selectedStore.id,

            file,

        });

        setResult(response);

        setFile(null);
    }

    return (

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-2xl font-bold text-white">

                Upload Sales CSV

            </h2>

            <p className="mt-2 text-slate-400">

                Upload your daily sales CSV or Excel file.

            </p>

            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">

<div className="flex flex-col gap-3 lg:flex-row lg:items-center">

    <label
        htmlFor="sales-upload"
        className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-600 bg-slate-800 px-6 py-6 transition hover:border-emerald-500 hover:bg-slate-700"
    >

        <div className="text-center">

            <Upload
                size={28}
                className="mx-auto mb-3 text-emerald-400"
            />

            <p className="font-semibold text-white">

                {file
                    ? file.name
                    : "Choose CSV / Excel File"}

            </p>

            <p className="mt-1 text-sm text-slate-400">

                Click here to browse files

            </p>

        </div>

    </label>

    <input
        id="sales-upload"
        type="file"
        accept=".csv,.xlsx,.xls"
        onChange={(e) =>
            setFile(
                e.target.files?.[0] ?? null
            )
        }
        className="hidden"
    />



</div>

                <button
                    disabled={!file || upload.isPending}
                    onClick={handleUpload}
                    className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                >

                    {upload.isPending
                        ? "Uploading..."
                        : "Upload"}

                </button>

            </div>

            {result && (

                <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-5">

                    <div className="flex items-center gap-2">

                        <CheckCircle
                            size={20}
                            className="text-emerald-400"
                        />

                        <h3 className="font-semibold text-emerald-400">

                            Upload Successful

                        </h3>

                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-3">

                        <div>

                            <p className="text-sm text-slate-400">

                                Processed

                            </p>

                            <p className="text-2xl font-bold text-white">

                                {result.sales_processed}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-400">

                                Failed Rows

                            </p>

                            <p className="text-2xl font-bold text-red-400">

                                {result.failed_rows}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-400">

                                Missing Products

                            </p>

                            <p className="text-2xl font-bold text-yellow-400">

                                {result.missing_products.length}

                            </p>

                        </div>

                    </div>

                    {result.missing_products.length > 0 && (

                        <div className="mt-5">

                            <p className="mb-2 font-medium text-white">

                                Missing Products

                            </p>

                            <ul className="list-disc pl-5 text-sm text-slate-300">

                                {result.missing_products.map((item) => (

                                    <li key={item}>

                                        {item}

                                    </li>

                                ))}

                            </ul>

                        </div>

                    )}

                </div>

            )}

        </section>

    );

}