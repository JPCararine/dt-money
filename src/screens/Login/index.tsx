import DismissKeyboardView from "@/components/DismissKeyBoardView";
import Logo from "@/components/Logo";
import { useAuthContext } from "@/context/auth.context";
import LoginForm from "@/screens/Login/LoginForm";
import { View } from "react-native"


export default function Login () {

    const {user} = useAuthContext();
    
    return (
        <DismissKeyboardView>
            <View className="flex-1 w-[82%] self-center">
            <Logo />
            <LoginForm />
            </View>
        </DismissKeyboardView>
    )
}