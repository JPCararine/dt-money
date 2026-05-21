import DismissKeyboardView from "@/components/DismissKeyBoardView";
import Logo from "@/components/Logo";
import { View } from "react-native"
import RegisterForm from "./RegisterForm";


export default function Login () {

    
    
    return (
        <DismissKeyboardView>
            <View className="flex-1 w-[82%] self-center">
            <Logo />
            <RegisterForm />
            </View>
        </DismissKeyboardView>
    )
}