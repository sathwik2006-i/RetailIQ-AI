import { useState } from "react";

import PageHeader from "../../components/common/PageHeader";

import StoreToolbar from "../../components/stores/StoreToolbar";
import StoreTable from "../../components/stores/StoreTable";
import StoreModal from "../../components/stores/StoreModal";
import DeleteStoreDialog from "../../components/stores/DeleteStoreDialog";

import type { Store } from "../../services/store.service";

export default function Stores() {

    const [search, setSearch] = useState("");

    const [modalOpen, setModalOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedStore, setSelectedStore] =
        useState<Store | null>(null);

    return (

        <main className="mx-auto max-w-[1700px] space-y-8 pb-10">

            <PageHeader />

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h1 className="text-4xl font-bold text-white">

                    Stores

                </h1>

                <p className="mt-2 text-slate-400">

                    Manage all your retail stores.

                </p>

            </section>

            <StoreToolbar

                search={search}

                onSearch={setSearch}

                onAdd={() => {

                    setSelectedStore(null);

                    setModalOpen(true);

                }}

            />

            <StoreTable

                search={search}

                onEdit={(store) => {

                    setSelectedStore(store);

                    setModalOpen(true);

                }}

                onDelete={(store) => {

                    setSelectedStore(store);

                    setDeleteOpen(true);

                }}

            />

            <StoreModal

                open={modalOpen}

                onClose={() => setModalOpen(false)}

                store={selectedStore}

            />

            <DeleteStoreDialog

                open={deleteOpen}

                onClose={() => setDeleteOpen(false)}

                store={selectedStore}

            />

        </main>

    );

}