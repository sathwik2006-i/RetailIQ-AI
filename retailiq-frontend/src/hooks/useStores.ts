import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {

    getStores,

    createStore,

    updateStore,

    deleteStore,

    type StoreCreate,

    type StoreUpdate,

} from "../services/store.service";

const QUERY_KEY = [
    "stores",
];

export function useStores() {

    return useQuery({

        queryKey: QUERY_KEY,

        queryFn: getStores,

    });

}

export function useCreateStore() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            store: StoreCreate
        ) =>
            createStore(store),

        onSuccess: () =>

            queryClient.invalidateQueries({

                queryKey: QUERY_KEY,

            }),

    });

}

export function useUpdateStore() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (

            data: {

                id: string;

                store: StoreUpdate;

            }

        ) =>

            updateStore(

                data.id,

                data.store

            ),

        onSuccess: () =>

            queryClient.invalidateQueries({

                queryKey: QUERY_KEY,

            }),

    });

}

export function useDeleteStore() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            id: string
        ) =>
            deleteStore(id),

        onSuccess: () =>

            queryClient.invalidateQueries({

                queryKey: QUERY_KEY,

            }),

    });

}