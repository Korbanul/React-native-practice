import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'

const Eleveted_Card = () => {
  return (
    <View >
      <Text style={styles.Headeing_text}>Eleveted Card</Text>
      <View style={styles.Container} >
        <ScrollView horizontal={true} >
          <View style={[styles.card,styles.cardOne]} >
            <Text>Tap</Text>
          </View>
          <View style={[styles.card,styles.cardTwo]}>
            <Text>Me</Text>
          </View>
          <View style={[styles.card,styles.cardThree]}>
            <Text>to</Text>
          </View>
          <View style={[styles.card,styles.cardFour]}>
            <Text>see</Text>
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  Headeing_text: {
    fontWeight: "bold",
    padding: 8,
    fontSize: 24
  },
  Container: {
    padding: 8,
    margin: 5
  },
  card: {
    flex: 1,
    height: 100,
    width: 120,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    margin: 3,
    marginHorizontal:5,
    elevation: 6,   //Show a black shadow
    shadowOffset: {
      width: 30,
      height: 30
    }


  },
  cardOne:{
    backgroundColor:"#dfe4ea"
    
  },
  cardTwo:{
    backgroundColor:"#60a3bc"
  },
  cardThree:{
    backgroundColor:"#f8c291"
  },
  cardFour:{
    backgroundColor:"#3c6382"
  }
})

export default Eleveted_Card