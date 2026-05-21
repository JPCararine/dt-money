import { dtMoneyApi } from "@/shared/api/dt-money";
import { TransactionCategory } from "@/shared/interface/https/transaction-categories-response";
import { TransactionCreate } from "@/shared/interface/https/transaction-create";
import { TransactionUpdate } from "@/shared/interface/https/transaction-update";
import { TransactionParams, TransactionResponse } from "@/shared/interface/https/transactions-params";
import { parseFiltersToRequestParams } from "@/shared/mappers/transaction.mapper";
import qs from "qs";

export const getTransactionCategories = async (): Promise<TransactionCategory[]> => {
    const {data} = await dtMoneyApi.get<TransactionCategory[]>("/transaction/categories");

    return data;
}

export const getTransactions = async (params: TransactionParams): Promise<TransactionResponse> => {

    const requestParams = parseFiltersToRequestParams(params);

    const { data } = await dtMoneyApi.get<TransactionResponse>("/transaction", {
        params: requestParams,
        paramsSerializer: (p) => qs.stringify(p, {arrayFormat: "repeat"}),
    });

    return data;
}

export const createTransaction = async (transaction: TransactionCreate): Promise<TransactionCreate> => {
    const { data } = await dtMoneyApi.post<TransactionCreate>("/transaction", transaction);

    return data;
}

export const deleteTransaction = async (id: number): Promise<void> => {
    await dtMoneyApi.delete<void>(`/transaction/${id}`);
}

export const updateTransaction = async (transaction: TransactionUpdate): Promise<TransactionUpdate> => {
    const { data } = await dtMoneyApi.put<TransactionUpdate>("/transaction", transaction)

    return data;
}