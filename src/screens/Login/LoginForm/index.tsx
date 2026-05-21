import { useForm } from "react-hook-form";
import { ActivityIndicator, Text, View } from "react-native";
import AppInput from "../../../components/AppInput";
import Button from "../../../components/Button";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { PublicStackParamsList } from "@/routes/PublicRoutes";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./schema";
import { useAuthContext } from "@/context/auth.context";
import { AxiosError } from "axios";
import { AppError } from "@/shared/helpers/AppError";
import { useSnackbarContext } from "@/context/snackbar.context";
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";
import { colors } from "@/shared/colors";


export interface FormLoginProps {
    email: string;
    password: string;
}

export default function LoginForm() {

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormLoginProps>({
        defaultValues: {email: "", password: ""}, resolver: yupResolver(schema)
    });
    const { handleAuthenticate } = useAuthContext();
    const {handleError} = useErrorHandler();
    const { notify } = useSnackbarContext();

    const navigation = useNavigation<NavigationProp<PublicStackParamsList>>();

    const onSubmit = async (userData: FormLoginProps) => {
        try {
            await handleAuthenticate(userData);
        } catch (error) {
            handleError(error, "Falha ao logar");
        }
    };
    return (
        <>
        <AppInput 
        control={control}
        name="email" 
        label={"EMAIL"} 
        placeholder="Digite seu email" 
        leftIconName="mail-outline"
        />
        <AppInput 
        control={control}
        name="password" 
        label={"SENHA"} 
        placeholder="Sua senha" 
        leftIconName="lock-outline"
        secureTextEntry
        />
        <View className="flex-1 justify-between mt-8 mb-6 min-h-[300px]">
            <Button variant="fill" icon={"arrow-forward"} onPress={handleSubmit(onSubmit)}>
                {
                        isSubmitting ? <ActivityIndicator color={colors.white} /> : "Login"
                }
                </Button>
            <View>
                <Text className="mb-6 text-gray-300 text-base">Ainda não possui uma conta?</Text>
            <Button variant="outline" icon={"arrow-forward"} onPress={() => navigation.navigate("Register")}>Cadastrar</Button>
            </View>
        </View>
        
        </>
    )
}