import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Contact_List() {
    const persons = [{
        id: 1,
        name: "Gazi Korbanul Islam",
        age: 23,
        Address: "Kotalipara, Gopalgnaj",
        imageUrl: "https://media.licdn.com/dms/image/v2/D4D03AQGAe5G7c2qf7w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718251041978?e=2147483647&v=beta&t=q6C2rASUjvUcAmVAqOqa_8tTeQkaorwriWcgXC-P1Jo"
    }, {
        id: 2,
        name: "Gazi Shanto",
        age: 24,
        Address: "Barshapa, Kotalipara",
        imageUrl: "https://media.licdn.com/dms/image/v2/D4D03AQGAe5G7c2qf7w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718251041978?e=2147483647&v=beta&t=q6C2rASUjvUcAmVAqOqa_8tTeQkaorwriWcgXC-P1Jo"
    }, {
        id: 3,
        name: "Taj",
        age: 22,
        Address: "Mollahat, Bagerhat",
        imageUrl: "https://media.licdn.com/dms/image/v2/D4D03AQGAe5G7c2qf7w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718251041978?e=2147483647&v=beta&t=q6C2rASUjvUcAmVAqOqa_8tTeQkaorwriWcgXC-P1Jo"
    }, {
        id: 4,
        name: "Nahid",
        age: 22,
        Address: "Sadar, Narshindi",
        imageUrl: "https://media.licdn.com/dms/image/v2/D4D03AQGAe5G7c2qf7w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1718251041978?e=2147483647&v=beta&t=q6C2rASUjvUcAmVAqOqa_8tTeQkaorwriWcgXC-P1Jo"
    }]
    return (
        <View style={styles.Container}>
            <Text style={styles.HeaderText}>Contact List</Text>
            <ScrollView style={styles.ListContainer}>
                {persons.map(({ id, name, age, Address, imageUrl }) => (
                    <View key={id} style={[styles.userCard, styles.userCardElevation]}>
                        <Image
                            source={{ uri: imageUrl }}
                            style={styles.UserImage}
                        />
                        <View style={styles.userDetails}>
                            <Text style={styles.id}>Id: {id}</Text>
                            <Text style={styles.Name}>Name: {name}</Text>
                            <Text style={styles.age}>Age: {age}</Text>
                            <Text style={styles.Address}>Address: {Address}</Text>
                        </View>

                    </View>

                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        marginHorizontal: 12,
        marginVertical: 10
    },
    HeaderText: {
        fontWeight: "bold",
        fontSize: 24,
        padding: 8

    },
    ListContainer: {
        marginTop: 8
    },
    userCard: {
        paddingHorizontal: 12,
        paddingVertical: 12,
        marginTop: 8,
        borderRadius: 12,
        flexDirection:"row"
    },
    userCardElevation: {
        elevation: 2,
        backgroundColor: "#e1dff4",

    },
    UserImage: {
        height: 80,
        width: 80,
        borderRadius: 80 / 2,
        resizeMode: "contain",
        marginRight:16
    },
    userDetails:{},
    id: {
        color: "#000000",
        fontWeight: 600
    },
    Name: {
        color: "#000000",
        fontWeight: 600
    },
    age: {
        color: "#000000",
        fontWeight: 600
    },
    Address: {
        color: "#000000",
        fontWeight: 600
    }

})