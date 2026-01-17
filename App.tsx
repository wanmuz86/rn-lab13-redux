/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet,
 } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';



import React from "react"

import { Provider } from "react-redux"
import { store } from "./src/store"
import { MainScreen } from "./src/MainScreen"

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <MainScreen />
      </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
})

export default App


