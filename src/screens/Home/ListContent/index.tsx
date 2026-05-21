import { Text, View } from "react-native";
import { Transaction } from "@/shared/interface/https/transaction";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import {MaterialIcons} from "@expo/vector-icons";
import { colors } from "@/shared/colors";
import { format } from "date-fns/format";
import clsx from "clsx";
import RightAction from "./RightAction";
import LeftAction from "./LeftAction";
import React from "react";
import { moneyMapper } from "@/shared/utils/money-mapper";
import { TransactionTypes } from "@/shared/enums/transaction-types";

interface Props {
    transaction: Transaction;
}


export default function ListContent({transaction}: Props) {

    const swipeableRef = React.useRef<any>(null);
    const isRevenue = transaction.typeId === TransactionTypes.REVENUE;

    return (
        <Swipeable 
        ref={swipeableRef}
        containerStyle={{
            alignItems: "center",
            alignSelf: "center",
            overflow: "visible",
            width: "90%",
            marginBottom: 16,
        }}  
            renderLeftActions={() => <LeftAction transaction={transaction} swipeableRef={swipeableRef}/>}
            overshootLeft={false}
            renderRightActions={() => <RightAction transactionId={transaction.id}/>}
            overshootRight={false}
        > 
        <View className="h-[140]  bg-background-tertiary rounded-[6] p-6">
            <Text className="text-gray-500 text-base">{transaction.description}</Text>
            <Text className={clsx("font-roboto font-bold text-xl mt-4", 
                isRevenue ? "text-accent-brand-light" : "text-accent-red"
            )}>
                {isRevenue ? "R$" : "- R$"} {moneyMapper(transaction.value)}
            </Text>
            <View className="flex-row w-full justify-between items-center mt-2">
                <View className="items-center flex-row mt-3 gap-1">
                <MaterialIcons name="label-outline" size={20} color={colors.gray[700]}/>
                <Text className="text-gray-700 text-base mb-1">{transaction.category.name}</Text>
                </View>
                <View className="flex-row items-center mt-3">
                <MaterialIcons name="calendar-today" size={16} color={colors.gray[700]} />
                <Text className="text-gray-700 text-base">{format(transaction.createdAt, "dd/MM/yyyy")}</Text>
                </View>
            </View>
            
        </View>
        </Swipeable>
    )

}
