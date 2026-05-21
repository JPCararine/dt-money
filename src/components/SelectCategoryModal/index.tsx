
import { useTransactionContext } from "@/context/transaction.context";
import clsx from "clsx";
import React, { useEffect, useMemo } from "react";
import { TouchableOpacity, Text, Modal, View, TouchableWithoutFeedback, FlatList } from "react-native";
import CheckBox  from "expo-checkbox";

interface Props {
    selectedCategory: number;
    onSelect: (categoryId: number) => void;
}


export default function SelectCategoryModal ({ selectedCategory, onSelect}: Props) {

    const [showModal, setShowModal] = React.useState(false);

    const { categories } = useTransactionContext();

    const handleModal = () => setShowModal((prevState) => !prevState)

    const handleSelect = (categoryId: number) => {
        onSelect(categoryId);
        setShowModal(false);
    }

    const selected = useMemo(() => categories.find((item) => item.id === selectedCategory),
     [categories, selectedCategory])


    return (
        <>
        <TouchableOpacity onPress={handleModal} className="h-[50] bg-background-primary my-2 rounded-[6] pl-4 justify-center">
            <Text className={clsx("text-lg", selected ? "text-white" : "text-gray-700")}>{selected?.name ?? "Categoria"}</Text>
        </TouchableOpacity>

        <Modal visible={showModal} transparent animationType="slide">
            <TouchableWithoutFeedback onPress={handleModal}>
                <View className="flex-1 justify-center items-center bg-black/50">
                    <View className="w-[90%] bg-background-secondary p-4 rounded-xl">
                        <Text className="text-white text-lg mb-4">
                            Selecione uma categoria
                        </Text>
                        <FlatList keyExtractor={(item) => `category-${item.id}`}data={categories} renderItem={({ item }) => (
                            <TouchableOpacity className="flex-row items-center bg-gray-800 rounded-lg mb-2 p-4" onPress={() => handleSelect(item.id)}>
                                <CheckBox className="mr-2"value={selected?.id === item.id} 
                                onValueChange=
                                {() => {
                                    handleSelect(item.id)}
                                }
                                />
                                <Text className="text-white font-roboto font-bold text-lg">{item.name}</Text>
                            </TouchableOpacity>
                        )}
                        />
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
        </>
    )
}