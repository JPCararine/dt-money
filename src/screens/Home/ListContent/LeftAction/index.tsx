import { useSnackbarContext } from "@/context/snackbar.context";
import { colors } from "@/shared/colors";
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";
import EditModal from "./EditModal";
import { Transaction } from "@/shared/interface/https/transaction";
import { useBottomSheet } from "@gorhom/bottom-sheet";
import { useBottomSheetContext } from "@/context/bottomsheet.context";
import { Pressable } from "react-native-gesture-handler";
import { TransactionUpdate } from "@/shared/interface/https/transaction-update";
import { useTransactionContext } from "@/context/transaction.context";

interface Params {
    transaction: Transaction;
    swipeableRef: React.RefObject<any>;
}


export default function LeftAction({transaction, swipeableRef}: Params) {

        const [loading, setLoading] = React.useState(false);
        const { notify } = useSnackbarContext();
        
        const { handleError } = useErrorHandler();

        const { updateTransaction } = useTransactionContext();

        const { openBottomSheet, closeBottomSheet } = useBottomSheetContext();
    
        const handleUpdateTransaction = async (updatedTransaction: TransactionUpdate) => {
            try {
                setLoading(true);
                await updateTransaction(updatedTransaction);
                notify({
                    message: "Transação atualizada com sucesso!",
                    messageType: "SUCESS",
                })
                closeBottomSheet();
                swipeableRef.current?.close();
            } catch (error) {
                handleError(error)
            } finally {
                setLoading(false);
            }
            
        }
        
    return (
        <>
        <Pressable onPress={() => {
            openBottomSheet(<EditModal hideBottom={closeBottomSheet}transaction={transaction} onConfirm={handleUpdateTransaction} loading={loading}/>, 1);
        }}>
            <View className="h-[140] bg-accent-blue-dark w-[80] rounded-l-[6] items-center justify-center">
            <MaterialIcons name="edit" size={24} color={colors.white} />
            </View>
        </Pressable>
        </>
    )
}

