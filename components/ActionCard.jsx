import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function ActionCard() {
    function OpenWebsite(Link) {
        Linking.openURL(Link);
    }
    return (
        <View style={styles.Container}>
            <Text style={styles.HeadingText}>Blog Card</Text>
            <View style={[styles.Card, styles.Eleveted_card]}>
                <View style={styles.cardHeading}>
                    <Text style={styles.cardHeadingText}>What is "yt-dlp" ?  How to use it like a pro?</Text>
                </View>
                <Image
                    source={{ uri: "https://storage.ghost.io/c/91/6a/916a9f97-6ca5-4206-befd-00d97de05b3d/content/images/size/w1200/2024/08/ytdlp.jpg" }}
                    style={styles.Img}
                    alt='Blog image'
                />
                <View style={styles.CardDescription}>
                    <Text numberOfLines={3} style={styles.CardBodyText} >
                        Lorem ipsum dolor, sit amet consectetur
                        adipisicing elit. Deleniti velit deserunt
                        nulla iure natus, quia, possimus error accusamus
                        veniam culpa suscipit provident magni necessitatibus maxime, quaerat harum
                        nobis. Repellendus, quod?
                    </Text>
                </View>
                <View >
                    <TouchableOpacity onPress={() => OpenWebsite("https://www.google.com/search?q=what+is+ytdlp")} style={styles.CardButton}>
                        <Text style={styles.ReadMoreButton}>Read More</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        marginHorizontal: 5,
    },
    HeadingText: {
        fontWeight: "bold",
        fontSize: 24,
        padding: 8

    },
    Card: {
        borderRadius: 8,
        padding:8,
        marginBottom:5,
        marginTop:5
    },
    Eleveted_card: {
        elevation: 2,
        backgroundColor: "#ffff"
    },
    cardHeading: {
        marginHorizontal:5,
        marginVertical:5
    },
    cardHeadingText:{
        fontSize:16,
        fontWeight:600,


    },
    Img: {
        //React Native, "100%" only works if the parent has a defined height.
        height: 250,
        width: "100%",
        // resizeMode: "contain", //if i use contain then 
        
        // overflow: "hidden",
        //"cover" → fills area (recommended for cards)
        // "contain" → fits inside (may leave empty space)
        borderTopRightRadius: 8,
        borderTopLeftRadius: 8
        // contain: Scales down large images or scales up small images to fit the container fully.
        // cover: Fills the entire area but may crop the edges to maintain aspect ratio.
        // stretch: Distorts the image to fill the area—avoid this for your requirement

    },
    CardBodyText: {
        textAlign: "justify",
        padding: 5
    },
    CardDescription: {
        flex: 1,
        marginTop:5

    },
    CardButton: {
        flex: 1,
        justifyContent: "center",
        alignItems: "flex-start",
        marginBlockStart: 5,
        marginStart: 5,
        
    },
    ReadMoreButton: {
        borderRadius: 5,
        backgroundColor: "#5DA3FA",
        padding: 8,
        fontWeight:600

    }
})