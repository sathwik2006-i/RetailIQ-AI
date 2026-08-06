import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createTransaction,
    deleteTransaction,
    getTransactions,
    type InventoryTransactionCreate,
} from "../services/inventoryTransaction.service";

const QUERY_KEY = [
    "inventory-transactions",
];

export function useInventoryTransactions() {

    return useQuery({

        queryKey: QUERY_KEY,

        queryFn: getTransactions,

    });

}

export function useCreateTransaction() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            data: InventoryTransactionCreate
        ) =>
            createTransaction(data),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

        },

    });

}

export function useDeleteTransaction() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            id: string
        ) =>
            deleteTransaction(id),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: QUERY_KEY,
            });

        },

    });

}