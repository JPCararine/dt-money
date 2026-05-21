import { TotalTransactions } from "./total-transactions";
import { Transaction } from "./transaction";

export interface Pagination {
    page: number;
    perPage: number;
    totalRows?: number;
    totalPages: number;
}


export interface TransactionParams {
    page: number;
    perPage: number;
    searchText?: string;
    filters?: Filters;
}

export interface TransactionRequestParams {
    page: number;
    perPage: number;
    searchText?: string;
    from?: string;
    to?: string;
    typeId?: number;
    categoryIds?: number[];
}

export interface TransactionResponse {
    data: Transaction[];
    totalRows: number;
    totalPages: number;
    page: number;
    perPage: number;
    totalTransactions: TotalTransactions;
}

export interface Filters {
    to?: Date;
    from?: Date;
    typeId?: number;
    categoryIds: Record<number, boolean>;
}