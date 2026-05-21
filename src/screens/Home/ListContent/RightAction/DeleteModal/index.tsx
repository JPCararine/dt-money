
import Button from "@/components/Button";
import { colors } from "@/shared/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { Modal, View, TouchableWithoutFeedback, Text, TouchableOpacity, ActivityIndicator } from "react-native";

interface Params {
    visible: boolean;
    hideModal: () => void;
    onConfirm: () => void;
    loading: boolean;
}

export default function DeleteModal ({visible, hideModal, onConfirm, loading}: Params) {
    return (
        <View className="flex-1 absolute">
            <Modal animationType="slide" transparent visible={visible} onRequestClose={hideModal}>
                <TouchableWithoutFeedback onPress={hideModal}>
                    <View className="flex-1 items-center justify-center bg-black/50">
                    <TouchableWithoutFeedback onPress={((e) => e.stopPropagation())}>
                        <View className="m-5 bg-background-secondary rounded-2xl p-8 items-center shadow-lg w-[90%] h-[322] z-9 gap-4">
                            <View className="flex-row gap-2 items-center border-b border-gray-300 pb-6 w-full ">
                                <MaterialIcons name="error-outline" size={25} color={colors.gray[400]} style={{ opacity: 0.7}} />
                                <Text className="text-xl text-gray-400 flex-1 mb-1">Apagar transação?</Text>
                                <TouchableOpacity onPress={hideModal}>
                                    <MaterialIcons name="close" size={16} color={colors.gray[600]} />
                                </TouchableOpacity>
                            </View>
                            <View className="justify-center items-center gap-5 w-full h-[118] border-b border-gray-300 pb-6">
                                <Text className="text-base text-gray-500 leading-8">Tem certeza de que deseja apagar esta transação? Esta ação não poderá ser desfeita.</Text>
                            </View>
                            <View className="items-end gap-3 h-[64] w-full flex-row justify-end">
                                <TouchableOpacity 
                                className="justify-center items-center h-[40]  gap-2 px-4 border border-accent-brand rounded-md" 
                                onPress={hideModal}
                                >
                                        <Text className="text-accent-brand font-bold">Cancelar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity 
                                className="justify-center items-center w-[87] h-[40] gap-2 px-4 bg-accent-red-background-primary rounded-md"
                                onPress={onConfirm}
                                >
                                        <Text className="text-white font-roboto font-bold">{loading ? <ActivityIndicator /> : "Apagar"}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                        
                    </View>
                </TouchableWithoutFeedback>

            </Modal>
        </View>
    )
}