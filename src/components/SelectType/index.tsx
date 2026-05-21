import { colors } from "@/shared/colors";
import { TransactionTypes } from "@/shared/enums/transaction-types";
import { MaterialIcons } from "@expo/vector-icons";
import clsx from "clsx";
import { TouchableOpacity, View, Text } from "react-native";
import Button from "../Button";

interface Props {
    setTransactionType: (type: TransactionTypes) => void;
    typeId: number;
}

export default function TransactionTypeSelector ({ setTransactionType, typeId}: Props) {
   return (
    <View className="flex-row justify-between gap-2 mt-2">
        <TouchableOpacity onPress={() => setTransactionType(TransactionTypes.REVENUE)}
            className={clsx("flex-row items-center p-2 flex-1 justify-center h-[58] rounded-lg",
            typeId === TransactionTypes.REVENUE ?"bg-accent-brand" : "bg-background-tertiary"
        )}>
            <MaterialIcons 
            name="arrow-circle-up" 
            size={30} 
            color={typeId === TransactionTypes.REVENUE ? colors.white : colors['accent-brand-light']}
            className="mr-2"
            />
            <Text className="text-white font-bold font-roboto">Entrada</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTransactionType(TransactionTypes.EXPENSE)} className={clsx("flex-row items-center p-2 flex-1 justify-center h-[58] rounded-lg",
            typeId === TransactionTypes.EXPENSE ? "bg-accent-red" : "bg-background-tertiary"
        )}>
            <MaterialIcons 
            name="arrow-circle-down" 
            size={30} 
            color={typeId === TransactionTypes.EXPENSE ? colors.white : colors['accent-red']}
            className="mr-2"
            />
            <Text className="text-white font-bold font-roboto">Saída</Text>
        </TouchableOpacity>
    </View>
   ) 
}