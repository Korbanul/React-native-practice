import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'


const Dashboard = ({ navigation, route }) => {
    const { name } = route.params //this name and from Home props key = name must be same
    return (
        <View style={styles.container}>
            <Text>Dashboard</Text>
            <Text>{name}</Text>
            <Button title='Go to Home' onPress={() => navigation.goBack()} />
            <Button title='Go to Contact' onPress={() => navigation.push("Contact",{number:"01709801663"})} />
        </View>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})