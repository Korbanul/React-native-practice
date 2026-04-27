import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import CheckBox from '@react-native-community/checkbox';

export default function GeneratePassword() {

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            capital: false,
            small: false,
            number: false,
            special: false,
        }
    }
    )
    const [checkboxError, setCheckboxError] = useState('');

    const onSubmit = (data) => {
        if (!data.capital && !data.small && !data.number && !data.special) {
            setCheckboxError('Select at least one option'); // ← set error
            return; // ← stop
        }
        setCheckboxError('');

        let charPool = '';
        let selected = false;
        if (data.capital) { charPool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; selected = true }
        if (data.small) { charPool += 'abcdefghijklmnopqrstuvwxyz'; selected = true }
        if (data.number) { charPool += '0123456789'; selected = true }
        if (data.special) { charPool += '!@#$%^&*()_+-=[]{}'; selected = true }

        let pass = "";
        for (let i = 0; i < Number(data.Passwordlength); i++) {
            // pass += String.fromCharCode(Math.round(Math.random() * (max - min + 1)) + min);

            pass += charPool[Math.round(Math.random() * charPool.length)]
        }

        console.log(pass)

        Alert.alert(pass)
    }

    const Password_Options = [
        { key: 'capital', label: "Capital Letters (A-Z)" },
        { key: 'small', label: 'Small Letters (a-z)' },
        { key: 'number', label: 'Numbers (0-9)' },
        { key: 'special', label: 'Special Characters (!@#)' },

    ]

    return (
        <View style={styles.Container}>
            <View style={styles.box}>
                <View>
                    <Text style={styles.Heading}>GeneratePassword</Text>
                </View>
                <Controller
                    control={control}
                    name='Passwordlength'
                    rules={{
                        required: "Length is Required",
                        validate: {
                            isNumber: (v) => !isNaN(Number(v)) || "Must be a valid number",
                            isPositive: (v) => Number(v) > 0 || "Must be greater than 0",
                            isInteger: (v) => Number.isInteger(Number(v)) || "Must be a whole number",
                            maxLimit: (v) => Number(v) <= 64 || "Max password length is 64"
                        }

                    }}
                    render={({ field: { value, onChange } }) => (
                        <View>

                            <TextInput
                                value={value}
                                placeholder='Enter length of password e.g: 5'
                                onChangeText={onChange}
                                style={styles.inputbox}
                            />
                            {errors.Passwordlength && <Text style={styles.errorText}>{errors.Passwordlength.message}</Text>}
                        </View>

                    )}

                />

                <View>
                    <Text>Password must include:</Text>

                    {Password_Options.map(
                        ({ key, label }) => (
                            <View style={styles.checkboxConatiner} key={key}>
                                <Controller
                                    key={key}
                                    control={control}
                                    name={key}
                                    render={({ field: { value, onChange } }) => (
                                        <CheckBox
                                            value={value}
                                            onValueChange={(newVal) => onChange(newVal)}
                                            tintColors={{ true: '#4630EB', false: '#000000' }}
                                        />
                                    )}
                                />
                                <Text>{label}</Text>
                            </View>
                        ))}
                    {checkboxError ? <Text style={styles.errorText}>{checkboxError}</Text> : null}

                </View>


                <TouchableOpacity onPress={handleSubmit(onSubmit)} style={styles.buttonBox}>
                    <Text>Get Password</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        justifyContent: "center",
        // alignItems:"center",
        marginHorizontal: 15,

    },
    box: {
        backgroundColor: '#efebeb',
        borderRadius: 10,
        padding: 15,
        marginBottom: 5,
        elevation: 6
    },
    Heading: {
        textAlign: "center",
        color: '#000000',
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15

    },
    inputbox: {
        marginTop: 10,
        marginBottom: 10,
        borderWidth: 1.4,
        borderRadius: 8,
        backgroundColor: '#f9fafb',
        borderColor: '#d1d5db',
        padding: 10,
        marginHorizontal: 10,


    },
    buttonBox: {
        alignItems: "center",
        marginTop: 10,
        backgroundColor: '#8fabe7',
        borderRadius: 10,
        padding: 12
    },
    errorText: {
        color: "red"
    },
    checkboxConatiner: {
        flexDirection: "row",
        alignItems: "center"

    }

})
