import { TouchableOpacity, Text } from "react-native";
import {MaterialIcons} from "@expo/vector-icons";
import { TouchableOpacityProps } from "react-native";
import { PropsWithChildren } from "react";
import clsx from "clsx";
import { colors } from "@/shared/colors";

type AppButtonMode = "fill" | "outline";

type ButtonProps = TouchableOpacityProps & {
    children: React.ReactNode;
    variant?: AppButtonMode;
    icon?:  keyof typeof MaterialIcons.glyphMap;
    
}


export default function Button({children ,variant = "fill", icon, ...rest}: ButtonProps) {

    const isFill = variant === "fill";

    
    return (
            <TouchableOpacity
                className={clsx(
                "px-5 w-full rounded-lg items-center flex-row h-button",
                icon ? "justify-between" : "justify-center",
                {
                    "bg-accent-brand": isFill,
                    "bg-none border border-accent-brand": !isFill,
                }
                )}
                {...rest}
            >
                <Text
                className={clsx(
                    "text-base",
                    {
                    "text-white font-roboto font-bold": isFill,
                    "text-accent-brand font-roboto font-bold": !isFill
                    }
                     
                )}
                >
                {children}
                </Text>

                {icon && (
                <MaterialIcons
                    name={icon}
                    size={24}
                    color={isFill ? colors.white : colors["accent-brand"]}
                />
                )}
            </TouchableOpacity>
            );
    
}