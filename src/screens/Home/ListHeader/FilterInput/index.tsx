import { useBottomSheetContext } from "@/context/bottomsheet.context";
import { colors } from "@/shared/colors";
import { Transaction } from "@/shared/interface/https/transaction";
import { MaterialIcons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import FilterModal from "./FilterModal";
import { useTransactionContext } from "@/context/transaction.context";
import React, { useEffect } from "react";

type Props = {
    transactions: Transaction[];
}

export default function FilterInput ({transactions}: Props) {

    const{ openBottomSheet } = useBottomSheetContext();

    const [text, setText] = React.useState("");

    const { pagination, setSearchText, setDraftFilters, filters } = useTransactionContext();

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchText(text);
        }, 500);

        return () => clearTimeout(handler);
    }, [text])

    useEffect(() => {
        setDraftFilters(filters);
    }, [filters]);

    

    return (
        <View className="p-6">
            <View className="justify-between items-center w-full flex-row">
                <Text className="text-white font-roboto text-lg">Transações</Text>
                <Text className="text-gray-700 text-base">{transactions.length} {transactions.length === 1 ? "item" : "itens"} de {pagination.totalRows}</Text>
            </View>
            <View className="h-[48] w-full flex-row items-center bg-background-primary mt-4 px-4">
                <TextInput value={text} onChangeText={setText} placeholder="Busque uma transação" className="text-base text-white flex-1" placeholderTextColor={colors.gray[700]}/>
                <TouchableOpacity activeOpacity={0.6} onPress={() => openBottomSheet(<FilterModal></FilterModal>, 1)}>
                <MaterialIcons name="filter-list" size={24} color={colors["accent-brand-light"]}/>
                </TouchableOpacity>
            </View>
        </View>    
    )
}
