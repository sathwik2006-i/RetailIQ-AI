import api from "./api";

export interface ProductUploadResponse {

    products_created: number;

    duplicates: number;

    failed_rows: number;

}

export async function uploadProducts(

    storeId: string,

    file: File,

): Promise<ProductUploadResponse> {

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(

        `/products/upload/${storeId}`,

        formData,

        {

            headers: {

                "Content-Type": "multipart/form-data",

            },

        },

    );

    return response.data;

}