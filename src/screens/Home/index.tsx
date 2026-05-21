import { useTransactionContext } from "@/context/transaction.context";
import { useErrorHandler } from "@/shared/hooks/useErrorHandler";
import React, { useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ListHeader from "./ListHeader";
import ListContent from "./ListContent";
import { RefreshControl } from "react-native-gesture-handler";
import { colors } from "@/shared/colors";

export default function Home() {
    const { handleError } = useErrorHandler();
    const { 
      fetchCategories, fetchTransactions, 
      transactions, refreshTransactions, 
      handleLoadings, loadings, 
      loadMoreTransactions, fetchTotalTransactions, 
      searchText, filters
    } = useTransactionContext();
    

    const handleFetchCategories = async () => {
    try {
      handleLoadings({
        key: 'initial',
        value: true,
      })
      await fetchCategories()
    } catch (error) {
      handleError(error)
    } finally {
      handleLoadings({
        key: 'initial',
        value: false,
      })
    }
  }

  const handleFetchInitialTransactions = async () => {
    try {
      handleLoadings({
        key: 'initial',
        value: true,
      })
      await fetchTransactions({ page: 1 })
    } catch (error) {
      handleError(error, 'Falha ao buscar transações')
    } finally {
      handleLoadings({
        key: 'initial',
        value: false,
      })
    }
  }

  const handleLoadMoreTransactions = async () => {
    try {
      handleLoadings({
        key: 'loadMore',
        value: true,
      })
      await loadMoreTransactions()
    } catch (error) {
      handleError(error, 'Falha ao carregar novas transações')
    } finally {
      handleLoadings({
        key: 'loadMore',
        value: false,
      })
    }
  }

  const handleRefreshTransactions = async () => {
    try {
      handleLoadings({
        key: 'refresh',
        value: true,
      })
      await refreshTransactions();
    } catch (error) {
      handleError(error, 'Falha ao recarregar as transações')
    } finally {
      handleLoadings({
        key: 'refresh',
        value: false,
      })
    }
  }

  useEffect(() => {
    (async () => {
      await Promise.all([
        handleFetchCategories(),
      ])
    })()
  }, [])

  useEffect(() => {
    (async () => {
      await Promise.all([
        handleFetchInitialTransactions(),
        fetchTotalTransactions(),
      ])
    })()
  }, [searchText, filters])
  return (
    <SafeAreaView className="flex-1 bg-background-primary">
      <FlatList
        className="bg-background-secondary"
        keyExtractor={({ id }) => `transaction-${id}`}
        data={transactions}
        renderItem={({ item }) => <ListContent transaction={item} />}
        ListHeaderComponent={ListHeader}
        onEndReached={handleLoadMoreTransactions}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={loadings.initial ? null : 
                <View className="justify-center items-center pt-20 flex-1">
                    <Text className="text-gray-700 text-base">Nenhuma transação encontrada.</Text>
                </View>
        }
        ListFooterComponent={
          loadings.loadMore ? (
            <ActivityIndicator
              color={colors['accent-brand-light']}
              size="large"
            />
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={loadings.refresh}
            onRefresh={handleRefreshTransactions}
          />
        }
      />
    </SafeAreaView>
  )
}

