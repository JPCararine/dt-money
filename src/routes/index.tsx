
import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import {SystemBars} from "react-native-edge-to-edge";
import { useAuthContext } from "@/context/auth.context";
import Loading from "@/screens/Loading";



export default function NavigationRoutes () {
    const [loading, setLoading] = React.useState(true);
    const { user, token } = useAuthContext();

    const Routes = React.useCallback(() => {
        if(loading) {
            return <Loading setLoading={setLoading}/>
        }
        if(!user || !token) {
            return <PublicRoutes />;
        } else {
            return <PrivateRoutes />
        }
    }, [user, token, loading]);
    
    return (
        <NavigationContainer>
            <SystemBars style={"light"} />
            <Routes />
        </NavigationContainer>
    )
}