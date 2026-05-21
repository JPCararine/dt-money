import { FormLoginProps } from "@/screens/Login/LoginForm";
import { FormRegisterProps } from "@/screens/Register/RegisterForm";
import { dtMoneyApi } from "@/shared/api/dt-money";
import { IAuthenticateResponse } from "@/shared/interface/https/authenticate-response";

export const authenticate = async (userData: FormLoginProps): Promise<IAuthenticateResponse> => {
    const { data } = await dtMoneyApi.post<IAuthenticateResponse>("/auth/login", userData);

    return data;
}
export const register = async (userData: FormRegisterProps): Promise<IAuthenticateResponse> => {
    const { data } = await dtMoneyApi.post<IAuthenticateResponse>("/auth/register", userData);

    return data;
}

