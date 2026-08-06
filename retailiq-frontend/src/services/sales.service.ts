import api from "./api";

export interface StatementUploadResponse {

    id: string;

    store_id: string;

    file_name: string;

    source_type: string;

    upload_status: string;

    transaction_count: number;

    total_credit: string;

    total_debit: string;

    created_at: string;

    updated_at: string;

}

export async function uploadStatement(

    storeId: string,

    file: File,

): Promise<StatementUploadResponse> {

    const formData = new FormData();

    formData.append(
        "store_id",
        storeId,
    );

    formData.append(
        "file",
        file,
    );

    const response =
        await api.post(

            "/sales/upload",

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