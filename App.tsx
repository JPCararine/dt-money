import "./global.css";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import NavigationRoutes from "@/routes";
import { AuthContextProvider } from "@/context/auth.context";
import { SnackbarContextProvider } from "@/context/snackbar.context";
import Snackbar from "@/components/Snackbar";
import BottomSheetProvider from "@/context/bottomsheet.context";
import TransactionContextProvider from "@/context/transaction.context";
import { PropsWithChildren } from "react";

function AppProviders({ children }: PropsWithChildren) {
  return (
    <SnackbarContextProvider>
      <AuthContextProvider>
        <TransactionContextProvider>
          <BottomSheetProvider>{children}</BottomSheetProvider>
        </TransactionContextProvider>
      </AuthContextProvider>
    </SnackbarContextProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProviders>
        <NavigationRoutes />
        <Snackbar />
      </AppProviders>
    </GestureHandlerRootView>
  );
}
