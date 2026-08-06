import { useMutation } from "@tanstack/react-query";

import {

    uploadStatement,

} from "../services/sales.service";

export function useUploadStatement() {

    return useMutation({

        mutationFn: (

            data: {

                storeId: string;

                file: File;

            }

        ) =>

            uploadStatement(

                data.storeId,

                data.file,

            ),

    });

}