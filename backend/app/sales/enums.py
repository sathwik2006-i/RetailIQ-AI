from enum import Enum


class SourceType(str, Enum):
    CSV = "CSV"
    EXCEL = "EXCEL"
    BANK_STATEMENT = "BANK_STATEMENT"


class UploadStatus(str, Enum):
    UPLOADED = "UPLOADED"
    PROCESSING = "PROCESSING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"


class TransactionType(str, Enum):
    CREDIT = "CREDIT"
    DEBIT = "DEBIT"