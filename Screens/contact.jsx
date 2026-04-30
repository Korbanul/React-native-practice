import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'


const contact = ({navigation,route}) => {
    // const {name}=route.params //this name and from Home props key = name must be same
    const {number}=route.params
    return (
    <View style={styles.container}>
      <Text>Contact</Text>
      <Text>{number}</Text>
      <Button title='Go to Home' onPress={()=>navigation.popToTop()}/>
      {/* <Button title='Go to Home' onPress={()=>navigation.popToTop()}/> */}
    </View>
  )
}

export default contact

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    }
})