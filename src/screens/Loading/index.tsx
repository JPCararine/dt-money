import { useAuthContext } from "@/context/auth.context";
import { colors } from "@/shared/colors";
import { useEffect } from "react";
import { ActivityIndicator, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
    setLoading: (value: boolean) => void
}

export default function Loading({ setLoading }: Props) {

    const { restoreUserSession, handleLogout } = useAuthContext();

    useEffect(() => {
        (async () => {
            try {
                const user = await restoreUserSession();
                if(!user) {
                   await handleLogout();
                }
            } catch(error) {
               await handleLogout();
            } finally {
                setLoading(false);
            }
        })();
    }, [])
    return (
        <SafeAreaView className="bg-background-primary items-center justify-center flex-1">
            <>
            <Image className="h-[48px] w-[255px]" source={require("../../../assets/icons/Logo.png")} />
            <ActivityIndicator color={colors.white} className="mt-20"/>
            </>
        </SafeAreaView>
    );
}