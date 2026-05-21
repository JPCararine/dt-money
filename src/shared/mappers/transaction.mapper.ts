import { TransactionParams, TransactionRequestParams } from "../interface/https/transactions-params";

export function parseFiltersToRequestParams(params: TransactionParams): TransactionRequestParams {

    const categoryIds = params.filters ? 
    Object.entries(params.filters.categoryIds)
    .filter(([_, checked]) => checked)
    .map(([id]) => Number(id)) : []

    return {
        page: params.page,
        perPage: params.perPage,
        searchText: params.searchText,
        typeId: params.filters?.typeId,
        from: params.filters?.from?.toISOString(),
        to: params.filters?.to?.toISOString(),
        categoryIds
    }
}