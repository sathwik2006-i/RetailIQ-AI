import api from "./api";

export type TransactionType =
    | "INITIAL_STOCK"
    | "PURCHASE"
    | "SALE"
    | "RETURN"
    | "DAMAGE"
    | "ADJUSTMENT";

export interface InventoryTransaction {
    id: string;

    inventory_id: string;

    transaction_type: TransactionType;

    quantity: number;

    notes: string | null;

    created_at: string;

    updated_at: string;
}

export interface InventoryTransactionCreate {
    inventory_id: string;

    transaction_type: TransactionType;

    quantity: number;

    notes?: string;
}

export async function getTransactions() {

    const response = await api.get<
        InventoryTransaction[]
    >(
        "/inventory-transactions"
    );

    return response.data;

}

export async function createTransaction(
    data: InventoryTransactionCreate
) {

    const response = await api.post<
        InventoryTransaction
    >(
        "/inventory-transactions",
        data
    );

    return response.data;

}

export async function getTransaction(
    id: string
) {

    const response = await api.get<
        InventoryTransaction
    >(
        `/inventory-transactions/${id}`
    );

    return response.data;

}

export async function deleteTransaction(
    id: string
) {

    await api.delete(
        `/inventory-transactions/${id}`
    );

}