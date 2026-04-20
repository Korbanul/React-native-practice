import React from "react";
import { Alert, ScrollView, Text, View } from "react-native"
import { Button } from "react-native";
import { StyleSheet } from "react-native";
export default function FlatCards() {
    return (

        <View  >
            {/* <Text>App</Text>
            <Text>Gazi Shanto</Text>
            <Button
            title="Hello"
            onPress={()=>{Alert.alert("Hi Vaia")}}
            /> */}
            <Text style={styles.headingText}>Flat Cards</Text>
            <View style={styles.Contaier}>
             
                    <View style={[styles.card, styles.cardOne]} >
                        <Text>Red</Text>
                    </View>
                    <View style={[styles.card, styles.cardTwo]} >
                        <Text>Green</Text>
                    </View>
                    <View style={[styles.card, styles.cardThree]} >
                        <Text>Blue</Text>
                    </View>
                   
                    
            </View>

        </View>

    );
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: "bold",
        paddingHorizontal: 8
    }
    ,
    Contaier: {
        flex: 1,
        alignItems: "center",
        flexDirection: "row",
        padding:8

    },
    card: {
        width: 100,
        height: 90,
        borderRadius: 5,
        flex: 1, // this will fill the full container
        justifyContent: "center",
        alignItems: "center",
        margin: 5
    },
    cardOne: {
        backgroundColor: "#EF5354"
    },
    cardTwo: {
        backgroundColor: "#50DBB4"
    },
    cardThree: {
        backgroundColor: "#5DA3FA"
    }
})