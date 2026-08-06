import api from "./api";

export interface Store {

    id: string;

    organization_id: string;

    name: string;

    city: string;

    locality: string;

    business_category: string;

    is_active: boolean;

}

export interface StoreCreate {

    name: string;

    city: string;

    locality: string;

    business_category: string;

}

export interface StoreUpdate {

    name?: string;

    city?: string;

    locality?: string;

    business_category?: string;

    is_active?: boolean;

}

export async function getStores(): Promise<Store[]> {

    const response = await api.get(
        "/stores"
    );

    return response.data;

}

export async function createStore(
    store: StoreCreate
): Promise<Store> {

    const response = await api.post(
        "/stores",
        store
    );

    return response.data;

}

export async function updateStore(
    id: string,
    store: StoreUpdate
): Promise<Store> {

    const response = await api.patch(
        `/stores/${id}`,
        store
    );

    return response.data;

}

export async function deleteStore(
    id: string
): Promise<void> {

    await api.delete(
        `/stores/${id}`
    );

}