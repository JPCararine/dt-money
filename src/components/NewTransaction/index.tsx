import { useBottomSheetContext } from "@/context/bottomsheet.context";
import { colors } from "@/shared/colors";
import { TransactionCreate } from "@/shared/interface/https/transaction-create";
import { MaterialIcons } from "@expo/vector-icons";
import React, { PropsWithChildren } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import CurrencyInput from "react-native-currency-input";
import TransactionTypeSelector from "../SelectType";
import SelectCategoryModal from "../SelectCategoryModal";
import { transactionSchema } from "./schema";
import * as Yup from "yup";
import Button from "../Button";
import ErrorMessage from "../ErrorMessage";
import { useTransactionContext } from "@/context/transaction.context";
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";

type ValidationErrorTypes = Record<keyof TransactionCreate, string>;


export default function NewTransaction() {

    const { closeBottomSheet } = useBottomSheetContext();

    const { createTransaction } = useTransactionContext();

    const { handleError } = useErrorHandler();

    const [loading, setLoading] = React.useState(false);

    const[transaction, setTransaction] = React.useState<TransactionCreate>({
        categoryId: 0,
        description: "",
        typeId: 0,
        value: 0,
    });

    const [validationErrors, setValidationErrors] = React.useState<ValidationErrorTypes>();

    const handleCreateTransaction = async () => {
        try {
            setLoading(true);
            await transactionSchema.validate(transaction, {
                abortEarly: false,
            })
            await createTransaction(transaction);
            closeBottomSheet();
        } catch(error) {
            if(error instanceof Yup.ValidationError) {
                const errors = {} as ValidationErrorTypes;

                error.inner.forEach((err) => {
                    if(err.path) {
                        errors[err.path as keyof TransactionCreate] = err.message;
                    }
                })
                setValidationErrors(errors);
            } else {
                handleError(error, "Falha ao criar transação");
            }
        } finally {
            setLoading(false);
        }
    }

    const setTransactionData = (key: keyof TransactionCreate, value: string | number) => {
        setTransaction((prevData) => ({
            ...prevData, [key]: value }));
        }

    return (
    <View className="px-8 py-5">
        <View className="flex-row items-center justify-between w-full">
        <Text className="text-white font-roboto text-xl font-bold">Nova transação</Text>
        <TouchableOpacity onPress={closeBottomSheet}>
        <MaterialIcons name="close" size={24} color={colors.gray[700]} />
        </TouchableOpacity>
        </View>
        <View className="flex-1 mt-8 mb-8">
            <TextInput placeholder="Descrição"
            onChangeText={(text) => setTransactionData("description", text)}
            placeholderTextColor={colors.gray[700]}
            value={transaction.description}
            className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-[6] pl-4" />
            {
            validationErrors?.description && <ErrorMessage>{validationErrors.description}</ErrorMessage>
            }
            <CurrencyInput 
            className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-[6] pl-4" 
            value={transaction.value}
            prefix="R$ "
            separator=","
            precision={2}
            minValue={0}
            onChangeValue={(value) => setTransactionData("value", value ?? 0)}
            />
            {
            validationErrors?.value && <ErrorMessage>{validationErrors.value}</ErrorMessage>
            }


            <SelectCategoryModal 
                selectedCategory={transaction.categoryId}
                onSelect={(categoryId) => setTransactionData("categoryId", categoryId)}
            />
            {
            validationErrors?.categoryId && <ErrorMessage>{validationErrors.categoryId}</ErrorMessage>
            }

            <TransactionTypeSelector 
            typeId={transaction.typeId}
            setTransactionType={(typeId) => setTransactionData("typeId", typeId)}
            />
            {
            validationErrors?.typeId && <ErrorMessage>{validationErrors.typeId}</ErrorMessage>
            }

            <View className="my-4">
                <Button onPress={handleCreateTransaction}>
                    {loading ? <ActivityIndicator color={colors.white} /> : "Registrar"}
                </Button>
            </View>
        </View>
    </View>
    )
}
