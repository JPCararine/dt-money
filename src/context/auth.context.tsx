import { FormLoginProps } from "@/screens/Login/LoginForm";
import { FormRegisterProps } from "@/screens/Register/RegisterForm";
import React, { useContext } from "react";
import { createContext, PropsWithChildren } from "react";
import * as authService from "@/shared/services/dt-money/auth.service";
import { IUser } from "@/shared/interface/https/user-interface";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { IAuthenticateResponse } from "@/shared/interface/https/authenticate-response";

type AuthContextType = {
    user: IUser | null;
    token: string | null;
    handleAuthenticate: (params: FormLoginProps) => Promise<void>;
    handleRegister: (params: FormRegisterProps) => Promise<void>;
    handleLogout: () => void;
    restoreUserSession: () => Promise<string | null>;
};

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthContextProvider ({children}: PropsWithChildren) {
    
    const [user, setUser] = React.useState<IUser | null>(null);
    const [token, setToken] = React.useState<string | null>(null);

    const handleAuthenticate = async (userData : FormLoginProps) => {
        const { user, token } = await authService.authenticate(userData)
        await AsyncStorage.setItem("dt-money-user", JSON.stringify({user, token}));
        setUser(user)
        setToken(token)
    }

    const handleRegister = async (formData: FormRegisterProps) => {
        const { user, token } = await authService.register(formData)
        await AsyncStorage.setItem("dt-money-user", JSON.stringify({user, token}));
        setUser(user)
        setToken(token)
    }

    const handleLogout = async () => {
        await AsyncStorage.clear();
        setToken(null);
        setUser(null);
    };

    const restoreUserSession = async () => {
        const userData = await AsyncStorage.getItem("dt-money-user");
        if(userData) {
            const {user, token} = JSON.parse(userData) as IAuthenticateResponse;
            setUser(user);
            setToken(token);
        }
        return userData;
    }

    return (
        <AuthContext.Provider value={{
            token, user, handleAuthenticate, handleRegister, handleLogout, restoreUserSession
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);

    return context;
}
