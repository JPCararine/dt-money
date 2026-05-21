import { TransactionCategory } from "@/shared/interface/https/transaction-categories-response";
import React, { useCallback, useContext } from "react";
import { createContext, PropsWithChildren } from "react";
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { TransactionCreate } from "@/shared/interface/https/transaction-create";
import { Filters, Pagination } from "@/shared/interface/https/transactions-params";
import { Transaction } from "@/shared/interface/https/transaction";
import { TotalTransactions } from "@/shared/interface/https/total-transactions";
import { TransactionUpdate } from "@/shared/interface/https/transaction-update";
import { TransactionTypes } from "@/shared/enums/transaction-types";

interface FetchTransactionsParams {
    page: number;
    perPage?: number;
}

interface Loadings {
    initial: boolean;
    refresh: boolean;
    loadMore: boolean;
}

interface HandleLoadingsParams {
    key: keyof Loadings;
    value: boolean;
}

interface HandleFiltersParams<K extends keyof Filters> {
    key: K;
    value: Filters[K];
}

const createEmptyFilters = (): Filters => ({
    categoryIds: {},
    typeId: undefined,
    to: undefined,
    from: undefined,
});

const INITIAL_LOADINGS: Loadings = {
    initial: false,
    refresh: false,
    loadMore: false,
};

const INITIAL_TOTAL_TRANSACTIONS: TotalTransactions = {
    expense: 0,
    revenue: 0,
    total: 0
};

const INITIAL_PAGINATION: Pagination = {
    page: 1,
    perPage: 15,
    totalRows: 0,
    totalPages: 0,
};

export type TransactionContextType = {
    fetchCategories: () => Promise<void>;
    categories: TransactionCategory[];
    totalTransactions: TotalTransactions;
    fetchTransactions: (params: FetchTransactionsParams) => Promise<void>;
    createTransaction: (transaction: TransactionCreate) => Promise<void>
    transactions: Transaction[];
    deleteTransaction: (id: number) => Promise<void>;
    updateTransaction: (transaction: TransactionUpdate) => Promise<void>;
    refreshTransactions: () => Promise<void>;
    loadMoreTransactions: () => Promise<void>;
    loadings: Loadings;
    handleLoadings: (params: HandleLoadingsParams) => void;
    pagination: Pagination;
    setSearchText: (text: string) => void;
    searchText: string;
    fetchTotalTransactions: () => Promise<void>;
    filters: Filters;
    handleFilters: <K extends keyof Filters>(params: HandleFiltersParams<K>) => void;
    handleCategoryFilter: (categoryId: number) => void;
    handleTypeFilter: (typeId: TransactionTypes) => void;
    draftFilters: Filters;
    setDraftFilters: (filters: Filters) => void;
    handleDraftFiltersToFilters: () => void;
    clearDraftFilters: () => void;
}

export const TransactionContext = createContext({} as TransactionContextType);

export default function TransactionContextProvider({ children }: PropsWithChildren) {
    const [categories, setCategories] = React.useState<TransactionCategory[]>([]);
    const [transactions, setTransactions] = React.useState<Transaction[]>([]);
    const [searchText, setSearchText] = React.useState("");
    const [filters, setFilters] = React.useState<Filters>(createEmptyFilters)
    const [draftFilters, setDraftFilters] = React.useState<Filters>(createEmptyFilters)
    
    const [loadings, setLoadings] = React.useState(INITIAL_LOADINGS)
    const [totalTransactions, setTotalTransactions] = React.useState<TotalTransactions>(INITIAL_TOTAL_TRANSACTIONS)

    const [pagination, setPagination] = React.useState<Pagination>(INITIAL_PAGINATION)

    const handleLoadings = useCallback(({key, value}: HandleLoadingsParams) => {
        setLoadings((prevValue) => ({ ...prevValue, [key]: value}))
    }, []) 

    

    const fetchCategories = useCallback(async () => {
        const categoriesResponse = await transactionService.getTransactionCategories();
        setCategories(categoriesResponse);
    }, [])


    const fetchTransactions = useCallback( async ({
        page = 1, perPage = pagination.perPage,
    }: FetchTransactionsParams) => {

        

        const transactionResponse = await transactionService.getTransactions({
            page,
            perPage,
            searchText,
            filters,
        });

        if(page === 1) {
            setTransactions(transactionResponse.data)
        } else {
            setTransactions((prevState) => [...prevState, ...transactionResponse.data])
        }

        
        setPagination(prevState => ({
            ...prevState,
            page,
            totalRows: transactionResponse.totalRows,
            totalPages: transactionResponse.totalPages,
        }));
        
    }, [pagination.perPage, searchText, filters])

    const fetchTotalTransactions = useCallback(async () => {
    const transactionResponse = await transactionService.getTransactions({
        page: 1,
        perPage: pagination.perPage,
        filters,
    });

    setTotalTransactions(transactionResponse.totalTransactions);
}, [pagination.perPage, filters]);

    const refreshTransactions = useCallback(async() => {
        await fetchTransactions({ page: 1});
        await fetchTotalTransactions();
    }, [fetchTransactions, fetchTotalTransactions]);

    const createTransaction = useCallback(async (transaction: TransactionCreate) => {
        await transactionService.createTransaction(transaction);

        await refreshTransactions();
    }, [refreshTransactions])

    const deleteTransaction = useCallback(async (id: number) => {
        await transactionService.deleteTransaction(id);

        await refreshTransactions();
    }, [refreshTransactions])

    const updateTransaction = useCallback(async (transaction: TransactionUpdate) => {
        await transactionService.updateTransaction(transaction);

        await refreshTransactions();
    }, [refreshTransactions])

    const loadMoreTransactions = useCallback( async () => {
        if(loadings.loadMore || pagination.page >= pagination.totalPages) return;
        await fetchTransactions({ page: pagination.page + 1 });
    }, [fetchTransactions, loadings.loadMore, pagination.page, pagination.totalPages]);

    const handleFilters = useCallback(<K extends keyof Filters> (
        { key, value }: HandleFiltersParams<K>) => {
        setDraftFilters(prev => ({
            ...prev,
            [key]: value
        }));
    }, [])

    const handleCategoryFilter = useCallback((categoryId: number) => {
        setDraftFilters(prev => ({
            ...prev,
            categoryIds: {
                ...prev.categoryIds,
                [categoryId]: !prev.categoryIds[categoryId],
            }
        }))
    }, [])
    
    const handleTypeFilter = useCallback((typeId: TransactionTypes) => {
        setDraftFilters(prev => ({
            ...prev,
            typeId: typeId === prev.typeId ? undefined : typeId, 
        }))
    }, [])

    const handleDraftFiltersToFilters = useCallback(() => {
        setFilters(draftFilters);
    }, [draftFilters]);

    const clearDraftFilters = useCallback(() => {
        setDraftFilters(createEmptyFilters());
    }, []);

    return (
        <TransactionContext.Provider value={{
            categories, 
            fetchCategories, 
            createTransaction, 
            fetchTransactions,
            totalTransactions, 
            transactions, 
            deleteTransaction,
            updateTransaction,
            refreshTransactions,
            handleLoadings,
            loadMoreTransactions,
            loadings,
            pagination,
            setSearchText,
            searchText,
            fetchTotalTransactions,
            filters,
            handleFilters,
            handleCategoryFilter,
            handleTypeFilter,
            draftFilters,
            setDraftFilters,
            handleDraftFiltersToFilters,
            clearDraftFilters,
        }}>
            {children}
        </TransactionContext.Provider>
    )

}
export const useTransactionContext = () => {
    return useContext(TransactionContext);
}
