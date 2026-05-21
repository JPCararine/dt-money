import { View, Image } from "react-native";
import LogoIcon from "../../../assets/icons/Logo.png";
import { useKeyboardVisible } from "@/shared/hooks/useKeyboardVisible";



export default function Logo() {

    const keyboardVisible = useKeyboardVisible();

    if(keyboardVisible) return <></>
    
    return (
        <View className="items-center justify-center w-full min-h-40">
            <Image source={LogoIcon} style={{ width: 255, height: 48 }} resizeMode="contain"/>
        </View>
    )
}