import api from "./api";

export interface Product {
    id: string;
    store_id: string;

    name: string;
    sku: string;
    barcode: string | null;

    category: string;
    brand: string;
    description: string | null;

    cost_price: string;
    selling_price: string;

    is_active: boolean;
}

export interface ProductCreate {
    store_id: string;

    name: string;
    sku: string;
    barcode?: string;

    category: string;
    brand: string;
    description?: string;

    cost_price: number;
    selling_price: number;
}

export interface ProductUpdate {
    name?: string;
    sku?: string;
    barcode?: string;

    category?: string;
    brand?: string;
    description?: string;

    cost_price?: number;
    selling_price?: number;

    is_active?: boolean;
}

export async function getProducts(
    storeId: string
): Promise<Product[]> {

    const response = await api.get(
        `/products/store/${storeId}`
    );

    return response.data;
}

export async function createProduct(
    product: ProductCreate
): Promise<Product> {

    const response = await api.post(
        "/products",
        product
    );

    return response.data;
}

export async function updateProduct(
    id: string,
    product: ProductUpdate
): Promise<Product> {

    const response = await api.patch(
        `/products/${id}`,
        product
    );

    return response.data;
}

export async function deleteProduct(
    id: string
): Promise<void> {

    await api.delete(
        `/products/${id}`
    );
}