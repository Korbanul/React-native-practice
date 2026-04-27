import React from 'react'
import { ScrollView, Text, View } from 'react-native';

import FormExample from "./Components/form"
import LoginScreen from "./Components/form2"
import Form3 from "./Components/form3"
import GeneratePassword from "./Components/GeneratePassword"
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {/* <ScrollView > */}


          {/* <FormExample/> */}
          {/* <LoginScreen /> */}
          {/* <Form3 /> */}
        {/* </ScrollView> */}
        <GeneratePassword/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

