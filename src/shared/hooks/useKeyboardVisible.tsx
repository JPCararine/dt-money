import React, { useEffect } from "react";
import { Keyboard } from "react-native";

export const useKeyboardVisible = () => {

    const [isKeyboardVisible, setIsKeyboardVisible] = React.useState(false);

    useEffect(() => {
        const keyboardShowListener = Keyboard.addListener("keyboardDidShow", () => {
            setIsKeyboardVisible(true);
        });
        const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setIsKeyboardVisible(false);
        })

        return () => {
            keyboardDidHideListener.remove();
            keyboardShowListener.remove();
        }
    }, []);

    return isKeyboardVisible;
}