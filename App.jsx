import { StyleSheet, Text, View } from 'react-native'
import {
  SafeAreaProvider,
  SafeAreaView,

} from 'react-native-safe-area-context';

import React from 'react'

import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"

import Dashboard from "./Screens/Dashboard";
import Home from "./Screens/Home";
import Contact from "./Screens/contact";
import Product from "./Screens/Product";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();



export default function App() {

  function HomeStack() {
    return(
    <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen
        name='Home'
        component={Home}
        options={{
          title: "First Page"

        }}

      />
      <Stack.Screen
        name='Dashboard'
        component={Dashboard}
        options={{
          title: "Second Page",
          animation: "slide_from_right",
          transitionSpec: {
            open: { animation: 'timing', config: { duration: 500 } }, // 600ms slow
            close: { animation: 'timing', config: { duration: 500 } },
          }
        }}
      />
      <Stack.Screen
        name='Contact'
        component={Contact}
        options={{
          title: "Third Page",
          animation: "fade_from_bottom",
          transitionSpec: {
            open: { animation: 'timing', config: { duration: 1000 } }, // 600ms slow
            close: { animation: 'timing', config: { duration: 1000 } },
          }
        }}
      />
    </Stack.Navigator>
    )
  }

  return (
    // <SafeAreaProvider style={{ flex: 1 }}>
    //   <SafeAreaView style={{ flex: 1 }}>
    //     <View style={styles.Container}>
    //       <Text>App</Text>
    //     </View>
    //   </SafeAreaView>

    // </SafeAreaProvider>
    <NavigationContainer>
      <Tab.Navigator>
      <Tab.Screen 
          name='HomeTab' 
          component={HomeStack}         // ✅ Stack inside Tab
          options={{ title: "Home", headerShown: false }} 
        />
        <Tab.Screen 
          name='Product'   
          component={Product}   
          options={{ title: "Product Page" }} 
        />
      </Tab.Navigator>
    </NavigationContainer>

  )
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})