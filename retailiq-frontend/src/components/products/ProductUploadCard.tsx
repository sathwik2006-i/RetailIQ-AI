import { useRef, useState } from "react";
import { Upload, FileText } from "lucide-react";

import { useStore } from "../../contexts/StoreContext";
import { useProductUpload } from "../../hooks/useProductUpload";

export default function ProductUploadCard() {

    const { selectedStore } = useStore();

    const uploadMutation = useProductUpload();

    const [file, setFile] = useState<File | null>(null);

    const fileInputRef =
        useRef<HTMLInputElement>(null);

    async function handleUpload() {

        if (!selectedStore || !file) {

            return;

        }

        try {

            await uploadMutation.mutateAsync({

                storeId: selectedStore.id,

                file,

            });

            alert("Products uploaded successfully.");

            setFile(null);

            if (fileInputRef.current) {

                fileInputRef.current.value = "";

            }

        } catch {

            alert("Failed to upload products.");

        }

    }

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h3 className="mb-5 text-xl font-semibold text-white">

                Upload Product Catalog

            </h3>

            <label

                htmlFor="product-upload"

                className="flex cursor-pointer items-center justify-between rounded-xl border-2 border-dashed border-slate-600 bg-slate-800 px-5 py-5 transition hover:border-emerald-500 hover:bg-slate-700"

            >

                <div className="flex items-center gap-4">

                    <div className="rounded-lg bg-emerald-500/20 p-3">

                        <FileText
                            size={22}
                            className="text-emerald-400"
                        />

                    </div>

                    <div>

                        <p className="font-medium text-white">

                            {file
                                ? file.name
                                : "Choose Product CSV"}

                        </p>

                        <p className="text-sm text-slate-400">

                            Supports .csv, .xlsx and .xls

                        </p>

                    </div>

                </div>

                <div className="rounded-lg bg-emerald-500 px-5 py-2 font-semibold text-white transition hover:bg-emerald-600">

                    Browse

                </div>

            </label>

            <input

                id="product-upload"

                ref={fileInputRef}

                type="file"

                accept=".csv,.xlsx,.xls"

                onChange={(e) =>

                    setFile(

                        e.target.files?.[0] ?? null

                    )

                }

                className="hidden"

            />

            <button

                onClick={handleUpload}

                disabled={

                    !file ||

                    uploadMutation.isPending

                }

                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"

            >

                <Upload size={18} />

                {uploadMutation.isPending

                    ? "Uploading..."

                    : "Upload Products"}

            </button>

        </div>

    );

}