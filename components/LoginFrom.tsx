import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView } from 'react-native'
import React, { useState } from 'react'
import * as Yup from 'yup'
import { Formik } from 'formik'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

export default function LoginFrom() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const userSchema = Yup.object().shape({
        email: Yup.string()
            .email('invalid email format ')
            .min(5, 'too small to be an email')
            .required('email is required')
        ,
        password: Yup.string()
            .required(' pass is required ')
            .min(2, ' min length of pass is 2 ')

    })

    const loginInfo = {
        email: 'ab@gmail.com',
        password: '123'
    }
    const handleLogin = (email: string, pass: string) => {
        if (email == loginInfo.email && pass == loginInfo.password)
            Alert.alert('login succcessful')
        else
            Alert.alert('login failed')
    }

    return (

        <
            // KeyboardAwareScroll 
            View
        // extraHeight = {400}
        // extraScrollHeight = {400}
         style={styles.container}>

            <View style={styles.formWrapper}>
                <Formik
                    initialValues={{ email: '', password: '' }}
                    validationSchema={userSchema}
                    onSubmit={(values) =>{
                        console.log(values)
                        handleLogin(values.email, values.password)
                    }
                    }
                >
                    {({
                        values,
                        errors,
                        touched,
                        isValid,
                        handleChange,
                        handleBlur,
                        handleSubmit,
            
                        // isSubmitting,
                        /* and other goodies */
                    }) => (
                        <>
                            <Text style={styles.title}>Login</Text>
                            <TextInput
                                placeholder="Email"
                                style={styles.input}
                                value={values.email}
                                onChangeText={handleChange('email')}
                                keyboardType="email-address"
                                onBlur={handleBlur('email')}
                            />
                            {touched.email && errors.email && (
                                <Text style={styles.errorText}>
                                    {errors.email}
                                </Text>
                            )}
                            <TextInput
                                placeholder="Password"
                                style={styles.input}
                                value={values.password}
                                onChangeText={handleChange('password')}
                                secureTextEntry
                                onBlur={handleBlur('password')}
                            />
                            {touched.password && errors.password && (
                                <Text style={styles.errorText}>
                                    {errors.password}
                                </Text>
                            )}

                            {/* {touched.email && touched.password && (
                                <Text style={styles.errorText}>Invalid email or password</Text>
                            )

                            } */}

                            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                                <Text style={styles.buttonText}>Login</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </Formik>



            </View>
        </
        // KeyboardAwareScroll
        View>

    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f9ffd0ff',
        width: '100%'
    },

    formWrapper: {
        marginVertical: 100,
        backgroundColor: '#dbf3f8d7',
        padding: 20,
        marginHorizontal: 10,
        borderRadius: 12,
        // elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: '#fefefe',
    },

    button: {
        backgroundColor: '#04a709ff',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },

    errorText: {
        color: 'red',
        fontSize: 14,
        marginBottom: 10,
        marginLeft: 5,
    },


});

