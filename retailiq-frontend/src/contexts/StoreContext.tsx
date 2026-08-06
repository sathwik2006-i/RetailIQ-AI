import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import type { ReactNode } from "react";

import {
    getStores,
} from "../services/store.service";

import type {
    Store,
} from "../services/store.service";

import { useAuth } from "./AuthContext";

interface StoreContextType {
    stores: Store[];
    selectedStore: Store | null;
    setSelectedStore: (store: Store) => void;
    loading: boolean;
}

const StoreContext = createContext<
    StoreContextType | undefined
>(undefined);

export function StoreProvider({
    children,
}: {
    children: ReactNode;
}) {

    const {
        user,
        loading: authLoading,
    } = useAuth();

    const [stores, setStores] =
        useState<Store[]>([]);

    const [
        selectedStore,
        setSelectedStore,
    ] = useState<Store | null>(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        if (authLoading) {

            return;

        }

        if (!user) {

            setStores([]);

            setSelectedStore(null);

            setLoading(false);

            return;

        }

        async function loadStores() {

            try {

                setLoading(true);

                const data =
                    await getStores();

                setStores(data);

                if (data.length > 0) {

                    setSelectedStore(
                        data[0]
                    );

                } else {

                    setSelectedStore(
                        null
                    );

                }

            } catch (error) {

                console.error(
                    "Failed to load stores:",
                    error
                );

            } finally {

                setLoading(false);

            }

        }

        loadStores();

    }, [user, authLoading]);

    return (

        <StoreContext.Provider
            value={{
                stores,
                selectedStore,
                setSelectedStore,
                loading,
            }}
        >

            {children}

        </StoreContext.Provider>

    );

}

export function useStore() {

    const context =
        useContext(StoreContext);

    if (!context) {

        throw new Error(
            "useStore must be used inside StoreProvider"
        );

    }

    return context;

}