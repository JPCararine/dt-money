import { View, Image, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Button from "@/components/Button";
import { colors } from "@/shared/colors";
import { useAuthContext } from "@/context/auth.context";
import React from "react";
import { useBottomSheet } from "@gorhom/bottom-sheet";
import { useBottomSheetContext } from "@/context/bottomsheet.context";
import NewTransaction from "../NewTransaction";



export default function AppHeader() {

    const { handleLogout } = useAuthContext();
    
    const { openBottomSheet } = useBottomSheetContext();
    
    
    return (
        <View>
        <View className="w-full flex-row justify-between bg-background-primary" style={{ padding: 16}}>
            <View>
                <Image source={require("../../../assets/icons/Logo.png")} style={{ width: 117, height: 30 }} resizeMode="contain"/>
                <TouchableOpacity className="flex-row items-center gap-2 mt-2 ml-2" onPress={handleLogout}>
                <MaterialIcons name="logout" size={16} color={colors.gray[600]}/>
                <Text className="text-base" style={{color: colors.gray[700]}}>Sair da conta</Text>
                </TouchableOpacity>
            </View>
           
            <TouchableOpacity 
            className="bg-accent-brand justify-center items-center rounded-xl" 
            style={{ width: 130, height: 50}}
            onPress={() => {
                openBottomSheet(<NewTransaction />, 0);
            }}
            >
                <Text className="text-white font-bold text-sm">Nova transação</Text>
            </TouchableOpacity>
            
            

        </View>
         
        </View>
        
    )
}