import {

    useMutation,

    useQueryClient,

} from "@tanstack/react-query";

import {

    uploadProducts,

} from "../services/productUpload.service";

export function useProductUpload() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({

            storeId,

            file,

        }: {

            storeId: string;

            file: File;

        }) =>

            uploadProducts(

                storeId,

                file,

            ),

        onSuccess: (_, variables) => {

            queryClient.invalidateQueries({

                queryKey: [

                    "products",

                    variables.storeId,

                ],

            });

        },

    });

}