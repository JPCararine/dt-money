import { useBottomSheetContext } from "@/context/bottomsheet.context";
import { colors } from "@/shared/colors";
import { TransactionCreate } from "@/shared/interface/https/transaction-create";
import { MaterialIcons } from "@expo/vector-icons";
import React, { PropsWithChildren } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import CurrencyInput from "react-native-currency-input";
import TransactionTypeSelector from "@/components/SelectType";
import SelectCategoryModal from "@/components/SelectCategoryModal";
import * as Yup from "yup";
import Button from "@/components/Button";
import ErrorMessage from "@/components/ErrorMessage"
import { Transaction } from "@/shared/interface/https/transaction";
import { TransactionUpdate } from "@/shared/interface/https/transaction-update";
import { transactionSchema } from "./schema";


type ValidationErrorTypes = Record<keyof TransactionUpdate, string>;

interface Params {
    transaction: Transaction;
    loading: boolean;
    onConfirm: (transaction: TransactionUpdate) => void | Promise<void>;
    hideBottom: () => void;
}

export default function EditModal({transaction, loading, onConfirm, hideBottom}: Params) {


    const[newTransaction, setNewTransaction] = React.useState<TransactionUpdate>({
            id: transaction.id,
            categoryId: transaction.categoryId,
            description: transaction.description,
            typeId: transaction.typeId,
            value: transaction.value,
        });

        const setNewTransactionData = (key: keyof TransactionUpdate, value: string | number) => {
                setNewTransaction((prevData) => ({
                    ...prevData, [key]: value }));
                }

        const [validationErrors, setValidationErrors] = React.useState<ValidationErrorTypes>();

        const handleConfirm = async () => {
            try {
                setValidationErrors(undefined);

                await transactionSchema.validate(newTransaction, {
                abortEarly: false,
                });

                await onConfirm(newTransaction);
            } catch (error) {
                if (error instanceof Yup.ValidationError) {
                const errors = {} as ValidationErrorTypes;

                error.inner.forEach((err) => {
                    const path = err.path as keyof TransactionUpdate;

                    if (path) {
                    errors[path] = err.message;
                    }
                });

                setValidationErrors(errors);
                return;
                }

                throw error;
            }
            };



    return (
        <View className="px-8">
            <View className="justify-between items-center flex-row">
                <Text className="text-white text-xl font-bold font-roboto">Editar transação</Text>
                <TouchableOpacity onPress={hideBottom} activeOpacity={0.8}>
                <MaterialIcons name="close" size={24} color={colors.gray[700]} />
                </TouchableOpacity>
            </View>
            <View className="flex-1 mt-8 mb-8">
                <TextInput 
                value={newTransaction.description} 
                onChangeText={(text) => setNewTransactionData("description", text)} 
                className="w-full h-[48] bg-background-primary text-gray-500 my-2 rounded-[6] text-base p-4" />
                {validationErrors?.description && (
                    <ErrorMessage>{validationErrors.description}</ErrorMessage>
                )}
                <CurrencyInput 
                value={newTransaction.value}
                onChangeValue={(value) => setNewTransactionData("value", value ?? 0)}
                className="w-full h-[48] bg-background-primary text-gray-700 my-2 rounded-[6] text-base pl-4"
                prefix="R$ "
                separator=","
                precision={2}
                minValue={0}
                />
                {validationErrors?.value && (
                    <ErrorMessage>{validationErrors.value}</ErrorMessage>
                )}
                <SelectCategoryModal 
                selectedCategory={newTransaction.categoryId} 
                onSelect={(categoryId) => setNewTransactionData("categoryId", categoryId)}
                />
                {validationErrors?.categoryId && (
                    <ErrorMessage>{validationErrors.categoryId}</ErrorMessage>
                )}
                <View className="mt-8 mb-16">
                <TransactionTypeSelector
                typeId={newTransaction.typeId} 
                setTransactionType={(typeId) => setNewTransactionData("typeId", typeId)}
                />
                {validationErrors?.typeId && (
                    <ErrorMessage>{validationErrors.typeId}</ErrorMessage>
                )}
                </View>
                <Button onPress={handleConfirm}>{loading ? <ActivityIndicator /> : "Atualizar"}</Button>
            </View>
        </View>
        
        
    )
}