// screens/LoginScreen.jsx  ← recommended file placement

import React, { useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';

// ─── Constants ────────────────────────────────────────────────────────────────

const VALIDATION_RULES = {
    name: {
        required: 'Name is required',
        minLength: { value: 3, message: 'Minimum 3 characters' },
        maxLength: { value: 50, message: 'Maximum 50 characters' },
        pattern: {
            value: /^[a-zA-Z\s]+$/,
            message: 'Name must contain letters only',
        },
    },
    password: {
        required: 'Password is required',
        minLength: { value: 6, message: 'Minimum 6 characters' },
        maxLength: { value: 32, message: 'Maximum 32 characters' },
        pattern: {
            value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
            message: 'Must contain at least one letter and one number',
        },
    },
};

// ─── Component ────────────────────────────────────────────────────────────────

const LoginScreen = () => {
    const passwordRef = useRef(null);

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        defaultValues: {
            name: '',
            password: '',
        },
        mode: 'onTouched', // ← validates on blur, not on every keystroke
    });

    // ─── Handlers ───────────────────────────────────────────────────────────────

    const onSubmit = async (data) => {
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log('Form Data:', data);
            reset();
        } catch (error) {
            console.error('Submission failed:', error);
            // In production: show toast/snackbar here, e.g. react-native-toast-message
        }
    };

    // ─── Render ─────────────────────────────────────────────────────────────────

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled" // ← tapping Submit while keyboard is open works correctly
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.card}>
                    <Text style={styles.title}>Login</Text>
                    <Text style={styles.subtitle}>Welcome back</Text>

                    {/* ── Name Field ── */}
                    <Controller
                        control={control}
                        name="name"
                        rules={VALIDATION_RULES.name}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <View style={styles.fieldWrapper}>
                                <Text style={styles.label}>Full Name</Text>
                                <TextInput
                                    style={[styles.input, errors.name && styles.inputError]}
                                    placeholder="John Doe"
                                    placeholderTextColor="#9ca3af"
                                    autoCapitalize="words"
                                    autoCorrect={false}
                                    textContentType="name"          // ← iOS autofill
                                    autoComplete="name"             // ← Android autofill
                                    returnKeyType="next"            // ← keyboard shows "Next"
                                    onSubmitEditing={() => passwordRef.current?.focus()} // ← chains to password
                                    blurOnSubmit={false}            // ← prevents keyboard dismiss on Next
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                                {errors.name && (
                                    <Text style={styles.errorText}>{errors.name.message}</Text>
                                )}
                            </View>
                        )}
                    />

                    {/* ── Password Field ── */}
                    <Controller
                        control={control}
                        name="password"
                        rules={VALIDATION_RULES.password}
                        render={({ field: { onChange, onBlur, value } }) => (
                            <View style={styles.fieldWrapper}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    ref={passwordRef}              // ← receives focus from name field
                                    style={[styles.input, errors.password && styles.inputError]}
                                    placeholder="Min 6 chars + number"
                                    placeholderTextColor="#9ca3af"
                                    secureTextEntry
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    textContentType="password"     // ← iOS autofill + suppresses strong password prompt
                                    autoComplete="password"        // ← Android autofill
                                    returnKeyType="done"           // ← keyboard shows "Done"
                                    onSubmitEditing={handleSubmit(onSubmit)} // ← submits from keyboard
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                                {errors.password && (
                                    <Text style={styles.errorText}>{errors.password.message}</Text>
                                )}
                            </View>
                        )}
                    />

                    {/* ── Submit Button ── */}
                    <TouchableOpacity
                        style={[styles.button, isSubmitting && styles.buttonDisabled]}
                        onPress={handleSubmit(onSubmit)}
                        disabled={isSubmitting}            // ← prevents double submission
                        activeOpacity={0.8}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <Text style={styles.buttonText}>Login</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
    flex: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,                              // ← Android shadow
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 24,
    },
    fieldWrapper: {
        marginBottom: 16,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#d1d5db',
        backgroundColor: '#f9fafb',
        padding: 12,
        borderRadius: 10,
        fontSize: 15,
        color: '#111827',
    },
    inputError: {
        borderColor: '#ef4444',                    // ← red border on error
        backgroundColor: '#fef2f2',
    },
    errorText: {
        color: '#ef4444',
        fontSize: 12,
        marginTop: 4,
    },
    button: {
        backgroundColor: '#2563eb',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonDisabled: {
        backgroundColor: '#93c5fd',               // ← faded blue while submitting
    },
    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
});