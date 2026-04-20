import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FancyImage() {
    return (
        <View style={styles.Container}>
            <Text style={styles.HeadingText}>Tranding Places</Text>
            <View style={[styles.Card, styles.CardElevated]}>
                <Image
                    // source={require('../Images/Sc.png')}
                    source={{ uri: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHMOMQzp9z6lh9oDxAJ1Fg4hh1i-t9I6_Nx6ai0f6GGprOJQbOyM-Jx7q9ETdr_Jdz3SNx97mJVPyXXTzjahYaqJ4qhw5jMCaQKrC4uOl0-j43sXgUsrLsdL8ketWWbDoMpIMOR=s1360-w1360-h1020-rw" }}
                    style={styles.CardImg}
                    alt='Screen'
                    // blurRadius={5}
                    fadeDuration={100}
                />

                <View style={styles.CardBody}>
                    <Text style={styles.CardTitle}>Lalbagh Fort</Text>
                    <Text style={styles.CardLabel}>Dhaka,Bangladesh</Text>
                    <Text style={styles.CardDescription}>
                        The Lalbagh Fort is a historic fort situated in the old city of Dhaka, Bangladesh.
                        Its name is derived from its neighbourhood, Lalbagh,
                        which means Red Garden. The term Lalbagh refers to reddish and pinkish hues in the Mughal
                        architecture. The original fort was called Fort Aurangabad.
                    </Text>
                    <Text style={styles.CardFooter}>
                        15 min away
                    </Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    HeadingText: {
        fontWeight: "bold",
        fontSize: 24,
        padding: 8

    },
    CardImg: {
        height: 250,
        width: "100%",
        borderTopRightRadius:8,
        borderTopLeftRadius:8,
        marginBottom:8
    },
    Container: {
        flex: 1
    },
    Card:{
        
        marginHorizontal: 8,
        marginVertical:8,
        borderRadius:8,
        
    },
    CardElevated:{
        elevation:2,
        backgroundColor: "#ffff"
    },
    CardBody: {
       padding:10,
        flex:1
    },
    CardTitle: {
        fontWeight: "bold",
        fontSize: 22,
        marginBottom:4
    },
    CardLabel: {
        marginBottom:12,
        color:"#485460"
    },
    CardDescription: {
        color:"#1e272e",
        marginBottom:12,
        textAlign:"justify",
        padding:3 
    },
    CardFooter: {
        color:"#474a4c"
    }

})