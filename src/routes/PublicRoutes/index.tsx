import { createStackNavigator } from "@react-navigation/stack"
import Register from "@/screens/Register"
import Login from "@/screens/Login"

export type PublicStackParamsList = {
    Login: undefined;
    Register: undefined;
}

export default function PublicRouters() {

    const PublicStack = createStackNavigator<PublicStackParamsList>()

    return (
        <PublicStack.Navigator screenOptions={{headerShown: false}}>
                <PublicStack.Screen name="Login" component={Login} />
                <PublicStack.Screen name="Register" component={Register} />
        </PublicStack.Navigator>
    )
}