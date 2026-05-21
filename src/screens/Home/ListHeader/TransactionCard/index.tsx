import { View, Text } from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import { colors } from "@/shared/colors";
import { TransactionTypes } from "@/shared/enums/transaction-types";
import clsx from "clsx";
import { useTransactionContext } from "@/context/transaction.context";
import {format} from "date-fns";
import { ptBR} from "date-fns/locale";
import { moneyMapper } from "@/shared/utils/money-mapper";

type TransactionCardType = TransactionTypes | "total";

interface Props {
    type: TransactionCardType;
    amount: number;
    
}

interface IconsData {
    name: keyof typeof MaterialIcons.glyphMap;
    color: string;
}

const ICONS: Record<TransactionCardType, IconsData> = {
    [TransactionTypes.REVENUE]: {
        color: colors["accent-brand-light"],
        name: "arrow-circle-up"
    },
    [TransactionTypes.EXPENSE]: {
        color: colors["accent-red"],
        name: "arrow-circle-down"
    },
    total: {
        name: "attach-money",
        color: colors.white
    }
}

interface CardData {
    label: string;
    bgColor: string;
}

const CARD_DATA: Record<TransactionCardType, CardData> = {
    [TransactionTypes.EXPENSE]: {
        label: "Saída",
        bgColor: "background-tertiary",
    },
    [TransactionTypes.REVENUE]: {
        label: "Entrada",
        bgColor: "background-tertiary"
    },
    total: {
        label: "Total",
        bgColor: "accent-brand-background-primary"
    }
}


export default function TransactionCard ({amount, type}: Props) {

    const iconData = ICONS[type];
    const cardData = CARD_DATA[type];

    const { transactions, filters } = useTransactionContext();

    const lastTransaction = transactions.find(({type: transactionType}) => transactionType.id === type);

    const renderDateInfo = () => {
    if (type === "total") {
      return filters.from && filters.to
        ? `${format(filters.from, "d MMMM", { locale: ptBR })} até ${format(filters.to, "d MMMM", { locale: ptBR })}`
        : "Todo período";
    }

    return lastTransaction?.createdAt
      ? format(
          lastTransaction.createdAt,
          `'Última ${cardData.label.toLocaleLowerCase()} em' d 'de' MMMM`,
          { locale: ptBR }
        )
      : "Nenhuma transação encontrada";
    };
    

    return (
            <View
            className={clsx(
                `bg-${cardData.bgColor} min-w-[280] rounded-[6] px-8 py-6 justify-between`,
                type === TransactionTypes.EXPENSE && "mr-12"
            )}
            >
                <View className="flex-row justify-between items-center mb-1">
                    <Text className="text-white font-roboto text-base">
                        {cardData.label}
                    </Text>

                    <MaterialIcons name={iconData.name} size={26} color={iconData.color} />
                </View>

                <View>
                    <Text className="text-white font-roboto font-bold text-2xl">
                        R$ {moneyMapper(amount)}
                    </Text>

                    <Text className={type === "total" ? "text-white text-base" : "text-gray-700"}>
                        {renderDateInfo()}
                    </Text>
                </View>
            </View>
  );
}
