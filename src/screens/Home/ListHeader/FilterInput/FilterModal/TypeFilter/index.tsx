import { useTransactionContext } from "@/context/transaction.context";
import { TransactionTypes } from "@/shared/enums/transaction-types";
import Checkbox from "expo-checkbox";
import { View, Text, TouchableOpacity } from "react-native";

export default function TypeFilter() {
    const { handleTypeFilter, draftFilters} = useTransactionContext();

    return (
        <View className="mb-6">
            <Text className="text-gray-700 text-sm font-roboto font-bold mb-5">Tipo</Text>
            <TouchableOpacity className="flex-row items-center py-2" onPress={() => handleTypeFilter(TransactionTypes.REVENUE)}>
                <Checkbox className="mr-4" value={draftFilters.typeId === TransactionTypes.REVENUE} onValueChange={() => handleTypeFilter(TransactionTypes.REVENUE)}/>
                <Text className="text-gray-700 text-lg">Entrada</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center py-2" onPress={() => handleTypeFilter(TransactionTypes.EXPENSE)}>
                <Checkbox className="mr-4" value={draftFilters.typeId === TransactionTypes.EXPENSE} onValueChange={() => handleTypeFilter(TransactionTypes.EXPENSE)}/>
                <Text className="text-gray-700 text-lg">Saída</Text>
            </TouchableOpacity>
        </View>
    )
}
