import FilterDate from "@/screens/Home/ListHeader/FilterInput/FilterModal/FilterDate";
import { useTransactionContext } from "@/context/transaction.context";
import { colors } from "@/shared/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";
import CategoryFilter from "./CategoryFilter";
import TypeFilter from "./TypeFilter";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

export default function FilterModal () {

    
    const { closeBottomSheet } = useBottomSheetContext();
    const {  handleDraftFiltersToFilters, clearDraftFilters} = useTransactionContext();
    return (
        <View className="flex-1 bg-gray[1000] p-6" style={{gap: 24}}>
            <View className="justify-between items-center w-full flex-row">
            <Text className="text-white font-roboto font-bold text-xl">Filtrar Transações</Text>
            <MaterialIcons name="close" size={20} color={colors.gray[300]} onPress={closeBottomSheet}/>
            </View>
            <View >
                <Text className="text-gray-700 text-sm font-roboto font-bold">Data</Text>
                <View className="flex-row gap-5 p-2">
                    <FilterDate />
                </View>
            
                <CategoryFilter />
                <TypeFilter />
                <View className="flex-row w-full justify-between items-center" style={{gap: 16}}>
                    <TouchableOpacity onPress={clearDraftFilters}className="h-[40] items-center justify-center w-[165] border border-accent-brand rounded-xl">
                        <Text className="text-base text-accent-brand font-roboto font-bold">Limpar filtro</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="h-[40] items-center justify-center w-[165] bg-accent-brand-light rounded-xl"
                    onPress={() => [handleDraftFiltersToFilters(), closeBottomSheet()]}
                    >
                        <Text className="text-base text-white font-roboto font-bold">Aplicar filtro</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}
