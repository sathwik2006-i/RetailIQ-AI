import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct,
} from "../services/product.service";

import type {
    Product,
    ProductCreate,
} from "../services/product.service";

export function useProducts(
    storeId?: string
) {

    return useQuery({

        queryKey: [
            "products",
            storeId,
        ],

        queryFn: () =>
            getProducts(storeId!),

        enabled: !!storeId,

        staleTime: 1000 * 60 * 5,

    });

}

export function useCreateProduct() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            product: ProductCreate
        ) =>
            createProduct(
                product
            ),

        onSuccess: (
            data: Product
        ) => {

            queryClient.invalidateQueries({

                queryKey: [
                    "products",
                    data.store_id,
                ],

            });

        },

    });

}

export function useUpdateProduct() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: ({
            id,
            product,
        }: {
            id: string;
            product: Partial<ProductCreate>;
        }) =>
            updateProduct(
                id,
                product
            ),

        onSuccess: (
            data: Product
        ) => {

            queryClient.invalidateQueries({

                queryKey: [
                    "products",
                    data.store_id,
                ],

            });

        },

    });

}

export function useDeleteProduct() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            variables: {
                id: string;
                storeId: string;
            }
        ) =>
            deleteProduct(
                variables.id
            ),

        onSuccess: (
            _,
            variables
        ) => {

            queryClient.invalidateQueries({

                queryKey: [
                    "products",
                    variables.storeId,
                ],

            });

        },

    });

}