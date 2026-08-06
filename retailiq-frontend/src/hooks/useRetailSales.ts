import {

    useMutation,

    useQuery,

    useQueryClient,

} from "@tanstack/react-query";

import {

    getRetailSales,

    uploadSales,

} from "../services/retailSales.service";

const QUERY_KEY = [
    "retail-sales",
];

export function useRetailSales(
    storeId?: string
) {

    return useQuery({

        queryKey: [
            ...QUERY_KEY,
            storeId,
        ],

        queryFn: () =>
            getRetailSales(
                storeId!
            ),

        enabled: !!storeId,

    });

}

export function useUploadSales() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (

            data: {

                storeId: string;

                file: File;

            }

        ) =>

            uploadSales(

                data.storeId,

                data.file

            ),

        onSuccess: () => {

            queryClient.invalidateQueries({

                queryKey: QUERY_KEY,

            });

        },

    });

}