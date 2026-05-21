import React, { useContext, useRef } from "react";
import { createContext, PropsWithChildren, useCallback } from "react";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { TouchableWithoutFeedback, View } from "react-native";
import { colors } from "@/shared/colors";
interface BottomsheetContextType {
    openBottomSheet: (content: React.ReactNode, index: number) => void
    closeBottomSheet: () => void;
}

export const BottomSheetContext = createContext({} as BottomsheetContextType);

export default function BottomSheetProvider ({ children }: PropsWithChildren) {

    const bottomSheetRef = useRef<BottomSheet>(null);
    const snapPoints = ["70%", "90%"];
    const [index, setIndex] = React.useState(-1);
    const [isOpening, setIsOpening] = React.useState(false);


    const [content, setContent] = React.useState<React.ReactNode | null>(null);

    const openBottomSheet = useCallback((newContent: React.ReactNode, index: number) => {
        setIndex(index);
        setContent(newContent);
        setIsOpening(true);
        requestAnimationFrame(() => {
            bottomSheetRef.current?.snapToIndex(index);
        })
    }, [])

    const closeBottomSheet = useCallback(() => {
        setIsOpening(false);
        setIndex(-1);
        bottomSheetRef.current?.close();
        setContent(null);
    }, [])

    const handleSheetChanges = useCallback((index: number) => {
        if(index === -1) {
            setIsOpening(false)
        }
    }, [])

    return (
        <BottomSheetContext.Provider value={{
            openBottomSheet,
            closeBottomSheet
        }}>
            {children}

            {isOpening && (
                <TouchableWithoutFeedback onPress={closeBottomSheet}>
                    <View className="absolute inset-0 bg-black/70 z-1" />
                </TouchableWithoutFeedback>
            )}

            <BottomSheet 
            ref={bottomSheetRef} 
            snapPoints={snapPoints} 
            style={{ zIndex: 2}} 
            index={index}
            enablePanDownToClose
            backgroundStyle={{
                backgroundColor: colors['background-secondary'],
                borderTopLeftRadius: 32,
                borderTopRightRadius: 32,
                elevation: 9,
            }}
            onChange={handleSheetChanges}
            >
                <BottomSheetScrollView>{content}</BottomSheetScrollView>
            </BottomSheet>
        </BottomSheetContext.Provider>
    )
}

export const useBottomSheetContext = () => {
    return useContext(BottomSheetContext);
}