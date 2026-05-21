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
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";
import { colors } from "@/shared/colors";

export interface FormRegisterProps {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function RegisterForm() {

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormRegisterProps>({
        defaultValues: ({name: "", password: "", email: "", confirmPassword: ""}), resolver: yupResolver(schema),
    });
    const { handleRegister } = useAuthContext();
    const { handleError } = useErrorHandler();
    

    const navigation = useNavigation<NavigationProp<PublicStackParamsList>>();
    
    const onSubmit = async (formData: FormRegisterProps) => {
        try {
            await handleRegister(formData)
    } catch (error) {
        handleError(error, "Falha ao cadastrar usuário");
    }
}
    return (
        <>
        <AppInput 
        control={control}
        name="name"
        label={"NOME"}
        placeholder="Seu nome completo"
        leftIconName="mail-outline"
        />
        <AppInput 
        control={control}
        name="email" 
        label={"EMAIL"} 
        placeholder="mail@exemplo.br" 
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
        <AppInput 
        control={control}
        name="confirmPassword" 
        label={"SENHA"} 
        placeholder="Confirme sua senha" 
        leftIconName="lock-outline"
        secureTextEntry
        />
        <View className="flex-1 justify-between mt-8 mb-6]">
            <Button variant="fill" icon={"arrow-forward"} onPress={handleSubmit(onSubmit)}>
                {
                isSubmitting ? <ActivityIndicator color={colors.white} /> : "Cadastrar"
                }
                </Button>
            <View>
            <Text className="mb-3 text-gray-300 text-base mt-8">Já possui uma conta?</Text>
            <Button variant="outline" icon={"arrow-forward"} onPress={() => navigation.goBack()}>Acessar</Button>
            </View>
        </View>
        
        </>
    )
}