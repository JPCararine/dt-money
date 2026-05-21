import { useTransactionContext } from "@/context/transaction.context";
import { colors } from "@/shared/colors";
import clsx from "clsx";
import { isValid } from "date-fns";
import { format } from "date-fns/format";
import { ptBR } from "date-fns/locale";
import React from "react";
import { PropsWithChildren } from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import DateTimePicker from "react-native-modal-datetime-picker"

export default function FilterDate ({children}: PropsWithChildren) {

    const { filters, handleFilters, draftFilters } = useTransactionContext();

    const [showStart, setShowStart] = React.useState(false);
    const [showEnd, setShowEnd] = React.useState(false);

    const onStartCancel = () => {
        setShowStart(false);
    }

    const onStartConfirm = (selectedDate: Date) => {
        setShowStart(false);
        handleFilters({ key: "from", value: selectedDate })
    }

    const onEndCancel = () => {
        setShowEnd(false);
    }

    const onEndConfirm = (selectedDate: Date) => {
        setShowEnd(false);
        handleFilters({ key: "to", value: selectedDate })
    }

    const formatData = (date?: Date) => {
        if(!date || !isValid(date)) {
            return undefined
        }
        return format(date, "dd/MM/yyyy", {
            locale: ptBR,
        })
    }

    return (
        <View className="flex-row justify-between mb-6" style={{borderBottomColor: colors.gray[700]}}>
            <View className="w-[48%]">
            <TouchableOpacity onPress={() => setShowStart(true)}className="rounded-md p-2 border-b border-gray-800">
                <Text className={clsx("text-lg", draftFilters.from ? "text-white" : "text-gray-700")}>{formatData(draftFilters.from) || "De"}</Text>
            </TouchableOpacity>
            </View>

            <View className="w-[48%]">
            <TouchableOpacity onPress={() => setShowEnd(true)}className="rounded-md p-2 border-b border-gray-800">
                <Text className={clsx("text-lg", draftFilters.to ? "text-white" : "text-gray-700")}>{formatData(draftFilters.to) || "Até"}</Text>
            </TouchableOpacity>
            </View>

            <DateTimePicker 
            isVisible={showStart} 
            date={draftFilters.from} 
            onCancel={onStartCancel} 
            onConfirm={onStartConfirm}
            mode="date"
            confirmTextIOS="Confirmar"
            cancelTextIOS="Cancelar"
            locale="pt_BR"
            />
            <DateTimePicker 
            isVisible={showEnd} 
            date={draftFilters.to} 
            onCancel={onEndCancel} 
            onConfirm={onEndConfirm}
            mode="date"
            confirmTextIOS="Confirmar"
            cancelTextIOS="Cancelar"
            locale="pt_BR"
            />
        </View>
    )
}