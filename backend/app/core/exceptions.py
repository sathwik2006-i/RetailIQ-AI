from app.core.error_codes import ErrorCode


class AppException(Exception):
    """Base exception for all application-specific errors."""

    status_code: int = 500
    error_code: ErrorCode = ErrorCode.INTERNAL_SERVER_ERROR
    message: str = "An unexpected error occurred."

    def __init__(self, message: str | None = None):
        self.message = message or self.message
        super().__init__(self.message)


class EmailAlreadyExistsError(AppException):
    status_code = 409
    error_code = ErrorCode.EMAIL_ALREADY_EXISTS
    message = "Email is already registered."


class InvalidCredentialsError(AppException):
    status_code = 401
    error_code = ErrorCode.INVALID_CREDENTIALS
    message = "Invalid email or password."

class InvalidTokenError(AppException):
    status_code = 401
    error_code = ErrorCode.INVALID_TOKEN
    message = "Invalid or expired access token."

class OrganizationAlreadyExistsError(AppException):
    status_code = 409
    error_code = ErrorCode.ORGANIZATION_ALREADY_EXISTS
    message = "Organization already exists."

class OrganizationNotFoundError(AppException):
    status_code = 404
    error_code = ErrorCode.ORGANIZATION_NOT_FOUND
    message = "Organization not found."

class StoreAlreadyExistsError(AppException):
    status_code = 409
    error_code = ErrorCode.STORE_ALREADY_EXISTS
    message = "A store with this name already exists."


class StoreNotFoundError(AppException):
    status_code = 404
    error_code = ErrorCode.STORE_NOT_FOUND
    message = "Store not found."


class ProductAlreadyExistsError(AppException):
    status_code = 409
    error_code = ErrorCode.PRODUCT_ALREADY_EXISTS
    message = "A product with this SKU or barcode already exists in this store."


class ProductNotFoundError(AppException):
    status_code = 404
    error_code = ErrorCode.PRODUCT_NOT_FOUND
    message = "Product not found."

class InventoryAlreadyExistsError(AppException):
    status_code = 409
    error_code = ErrorCode.INVENTORY_ALREADY_EXISTS
    message = "Inventory already exists for this product."


class InventoryNotFoundError(AppException):
    status_code = 404
    error_code = ErrorCode.INVENTORY_NOT_FOUND
    message = "Inventory not found."

class InventoryValidationError(AppException):
    status_code = 400
    code = "INVALID_INVENTORY"
    message = "Reserved quantity cannot exceed available quantity."

class InsufficientInventoryError(AppException):
    status_code = 400
    code = "INSUFFICIENT_INVENTORY"
    message = "Insufficient inventory available."