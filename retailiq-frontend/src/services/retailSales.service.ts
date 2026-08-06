import api from "./api";

export interface Sale {

    id: string;

    store_id: string;

    product_id: string;

    product_name: string;

    quantity: number;

    cost_price: string;

    selling_price: string;

    sale_date: string;

    created_at: string;

    updated_at: string;

}

export interface UploadResponse {

    sales_processed: number;

    inventory_updated: number;

    missing_products: string[];

    out_of_stock: string[];

    failed_rows: number;

}

export async function getRetailSales(
    storeId: string
): Promise<Sale[]> {

    const response = await api.get(
        `/retail-sales/${storeId}`
    );

    return response.data;

}

export async function uploadSales(

    storeId: string,

    file: File,

): Promise<UploadResponse> {

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await api.post(

            `/retail-sales/upload/${storeId}`,

            formData,

            {

                headers: {

                    "Content-Type":
                        "multipart/form-data",

                },

            }

        );

    return response.data;

}