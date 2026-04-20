import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import FlatCards from "./components/FlatCards"
import Eleveted_Card from "./components/Eleveted_Card"
import FancyImage from "./components/FancyImage"
import ActionCard from "./components/ActionCard"
import Contact_List from "./components/Contact_List"
import { ScrollView } from 'react-native'
const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
          <FlatCards />
          <Eleveted_Card/>
          <FancyImage/>
          <FancyImage/>
          <ActionCard/>
          <Contact_List/>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default App