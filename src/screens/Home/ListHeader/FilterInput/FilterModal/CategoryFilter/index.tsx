import { useTransactionContext } from "@/context/transaction.context";
import Checkbox from "expo-checkbox";
import { View, Text, TouchableOpacity } from "react-native";

export default function CategoryFilter() {
    
    const { categories, handleCategoryFilter, draftFilters } = useTransactionContext();

    
    
    

    

    return (
        <View className="mb-6">
            <Text className="text-gray-700 text-sm font-roboto font-bold mb-5">Categoria</Text>
        <View className="flex-row items-center flex-wrap overflow-hidden truncate" style={{gap: 16}}>
        {
            categories.map(({ id, name }) => (
                <TouchableOpacity key={`category-${id}`} className="flex-row items-center py-2" onPress={() => handleCategoryFilter(id)}>
                    <Checkbox value={Boolean(draftFilters.categoryIds[id])} onValueChange={() => handleCategoryFilter(id)} className="mr-4"/>
                    <Text className="text-gray-700 text-base">{name}</Text>
                </TouchableOpacity>
            ))
        }
        </View>
        </View>
    )
}
    
