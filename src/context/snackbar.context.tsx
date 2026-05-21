import React, { useContext } from "react";
import { createContext, PropsWithChildren } from "react";

export type SnackbarMessageType = "ERROR" | "SUCESS"

interface NotifyMessageParams {
    message: string;
    messageType: SnackbarMessageType;
}

export type SnackbarContextType = {
    message: string | null;
    type: SnackbarMessageType | null;
    notify: (params: NotifyMessageParams) => void
}

const SnackbarContext = createContext({} as SnackbarContextType);

export function SnackbarContextProvider({children}: PropsWithChildren) {
    const [message, setMessage] = React.useState<string | null>(null);
    const [type, setType] = React.useState<SnackbarMessageType | null>(null);

    const notify = ({message, messageType}: NotifyMessageParams) => {
        setMessage(message);
        setType(messageType);
        setTimeout(() => {
            setMessage(null);
            setType(null);
        }, 3000);
    }
    return (
        
        <SnackbarContext.Provider 
        value={{
            message,
            type,
            notify,
        }}>
            {children}
            </SnackbarContext.Provider>
    )
}

export const useSnackbarContext = () => {
    const context = useContext(SnackbarContext);

    return context;
}