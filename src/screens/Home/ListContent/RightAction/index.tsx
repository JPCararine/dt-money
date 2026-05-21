import { TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/shared/colors";
import React from "react";
import DeleteModal from "./DeleteModal";
import { useTransactionContext } from "@/context/transaction.context";
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";
import { useSnackbarContext } from "@/context/snackbar.context";

type Props = {
    transactionId: number;
}

export default function RightAction ({transactionId}: Props) {

    const [modalVisible, setModalVisible] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const { notify } = useSnackbarContext();
    const showModal = () => setModalVisible(true);

    const { handleError } = useErrorHandler();

    const hideModal = () => setModalVisible(false);

    const { deleteTransaction } = useTransactionContext();

    const handleDelete = async (id: number) => {
        try{ 
            setLoading(true);
            await deleteTransaction(id);
            notify({
                message: "Transação deletada com sucesso!",
                messageType: "SUCESS",
            })
            hideModal();
        } catch(error) {
            handleError(error);
        } finally {
            setLoading(false);
        }
        
        

        
    }

    return (
        <>
        <TouchableOpacity onPress={showModal} activeOpacity={0.8} className="h-[140] bg-accent-red-background-primary w-[80] rounded-r-[6] items-center justify-center">
            <MaterialIcons name="delete-outline" color={colors.white} size={30} />
        </TouchableOpacity>
        <DeleteModal visible={modalVisible} hideModal={hideModal} onConfirm={() => handleDelete(transactionId)} loading={loading}/>
        </>
    )
}
