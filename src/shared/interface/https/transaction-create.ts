export interface TransactionCreate {
    typeId: number;
    categoryId: number;
    value: number;
    description: string;
}