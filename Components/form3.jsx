import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'

export default function Form3() {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const onSubmit = (data) => {
        Alert.alert("Name: "+data.name+" \n"+"Password: "+data.password)
    }
    return (
        <View style={styles.Container}>
            <View style={styles.LoginCard}>
                <Text style={styles.HeadingText}>
                    Login
                </Text>
                <Controller
                    control={control}
                    name='name' //Must be unique we are registering this field
                    rules={{
                        required: "Name is required",
                        minLength: { value: 3, message: "Minimum 3 charecter nedded" },
                        maxLength:{value:20, message:"Name is too long"}

                    }}
                    render={({ field: { onChange, value } }) => (
                        <View style={styles.FieldWrapper}>
                            <Text style={styles.inputFieldLabel}>
                                Name <Text style={{ color: 'red' }}>*</Text>
                            </Text>
                            <TextInput
                                placeholder='Enter your name'
                                autoComplete="name"
                                
                                onChangeText={onChange}
                                value={value}
                                style={[styles.inputBox, errors.name && styles.inputErrorBox]}
                            />
                            {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
                        </View>
                    )}
                />
                <Controller
                    control={control}
                    name='password' //Must be unique we are registering this field
                    rules={{
                        required: "Password is required",
                        minLength: { value: 6, message: "Minimum 6 charecter nedded" }

                    }}
                    render={({ field: { onChange, value } }) => (
                        <View style={styles.FieldWrapper}>
                            <Text style={styles.inputFieldLabel}>Password<Text style={{ color: 'red' }}> *</Text></Text>
                            <TextInput
                                placeholder='Enter your password'
                                autoComplete="password"
                                secureTextEntry
                                onChangeText={onChange}
                                value={value}
                                style={[styles.inputBox, errors.password && styles.inputErrorBox]}
                            />.
                            {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                        </View>
                    )}
                />
                <TouchableOpacity
                    style={styles.Button}
                    onPress={handleSubmit(onSubmit)}>
                    <Text >Login</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        justifyContent: "center",
        marginHorizontal: 12
        // alignItems: "center"
    },
    LoginCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    HeadingText: {
        fontSize: 26,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 8,
        textAlign: "center"
    },
    inputFieldLabel: {
        marginBottom: 5
    },
    inputBox: {
        borderWidth: 1,
        borderColor: '#d1d5db',
        backgroundColor: '#f9fafb',
        padding: 12,
        borderRadius: 10,
        fontSize: 15,
        color: '#111827'
    },
    inputErrorBox: {
        borderColor: '#ef4444',       //red border on error
        backgroundColor: '#fef2f2',
    },
    errorText: {
        color: '#ef4444',
        fontSize: 12,
        marginTop: 8
    },

    FieldWrapper: {
        marginBottom: 16
    },
    Button: {
        alignItems: "center",
        marginTop: 10,
        backgroundColor: '#2563eb',
        borderRadius: 10,
        padding: 12
    }


})