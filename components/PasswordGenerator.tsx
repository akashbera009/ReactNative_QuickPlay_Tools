import { Alert, StyleSheet, Text, TouchableOpacity, View, TextInput, Switch } from 'react-native'
import React, { useState } from 'react'

import * as Yup from 'yup'
import { Formik } from 'formik'
import BouncyCheckbox from 'react-native-bouncy-checkbox'

export default function PasswordGenerator() {
    const formSchema = Yup.object().shape({
        passwordLength: Yup.number()
            .min(4, 'min length should be 4')
            .max(16, 'max length should be 16')
            .required("length is required")
    })

    const [isPasswordGenerated, setIsPasswordGeerated] = useState(false)
    const [password, SetPassword] = useState('')

    const [passLength, setPassLength] = useState('4')

    const [upperCaseInc, setUpperCaseInc] = useState(false)
    const [numberInc, setNumberInc] = useState(false)
    const [symbolInc, setSymbolInc] = useState(false)

    const generatePassword = (passLength: number): void => {
        let charList = "abcdefghijklmnopqrstuvwxyz"

        const upperCase: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const digits: string = '0123456789'
        const specialChar: string = '!@#$%^&*()_+=|";:.,/?~';

        if (upperCaseInc) charList += upperCase
        if (numberInc) charList += digits
        if (symbolInc) charList += specialChar;

        const passwordRes = createPassword(charList, passLength);

        SetPassword(passwordRes)
        setIsPasswordGeerated(true)

    }
    const createPassword = (charList: string, passLength: number): string => {
        let result: string = '';
        for (let i = 0; i < passLength; i++) {
            const charIdx = Math.floor(Math.random() * charList.length);
            result += charList[charIdx];
        }
        return result;
    }

    const resetPass = () => {
        setIsPasswordGeerated(false);
        SetPassword('')
        setPassLength('')

        setUpperCaseInc(false);
        setNumberInc(false);
        setSymbolInc(false)
    }

    return (
        <View style={styles.container}>
            <Formik
                initialValues={{ passwordLength: '' }}
                validationSchema={formSchema}
                onSubmit={values => {
                    console.log(values)
                    generatePassword(+values.passwordLength)
                }}
            >
                {({
                    values,
                    errors,
                    touched,
                    isValid,
                    handleChange,
                    handleSubmit,
                    handleReset,
                    handleBlur
                    /* and other goodies */
                }) => (
                    <>
                        <View style={styles.generatorContainer}>

                            <Text style={styles.header}>
                                Password Generator
                            </Text>

                            <View style={styles.inputOptions}>
                                <View style={[styles.singleLineIp, styles.even_singleLine]}>
                                    <Text>Paassword Length</Text>
                                    {touched.passwordLength && errors.passwordLength &&
                                        (
                                            <Text style={styles.errorText}>
                                                {errors.passwordLength}
                                            </Text>
                                        )
                                    }
                                    <TextInput
                                        value={values.passwordLength}
                                        onChangeText={handleChange('passwordLength')}
                                        onBlur={handleBlur('passwordLength')}
                                        placeholder='Ex.8'
                                        keyboardType='numeric'
                                        style={styles.lengthIppass}
                                    />
                                </View>


                                <View style={styles.singleLineIp}>
                                    <Text>Include Upper Case</Text>
                                    <BouncyCheckbox
                                        // disableBuiltInState
                                        isChecked={upperCaseInc}
                                        onPress={() => setUpperCaseInc(!upperCaseInc)}
                                        fillColor='#06cf35ff'
                                        // style={styles.bouncySelect}
                                        />
                                </View>
                                <View style={[styles.singleLineIp, styles.even_singleLine]}>
                                    <Text>Include Number</Text>
                                    <BouncyCheckbox
                                        // disableBuiltInState
                                        isChecked={numberInc}
                                        onPress={() => setNumberInc(!numberInc)}
                                        fillColor='#cf7106ff'
                                    />
                                </View>
                                <View style={styles.singleLineIp}>
                                    <Text>Include Symbol</Text>
                                    <BouncyCheckbox
                                        // disableBuiltInState
                                        isChecked={symbolInc}
                                        onPress={() => setSymbolInc(!symbolInc)}
                                        fillColor='#0660cfff'
                                    />
                                </View>

                            </View>
                            <View style={styles.actionBtn}>
                                <TouchableOpacity
                                    onPress={resetPass}
                                    style={[styles.actionBtnIndividual, styles.resetBtn]}>
                                    <Text>Reset</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    disabled={!isValid}
                                    onPress={handleSubmit}
                                    style={[styles.actionBtnIndividual, styles.GenerateBtn]}>
                                    <Text>Generate</Text>
                                </TouchableOpacity>
                            </View>

                            {isPasswordGenerated && (
                                <View style={styles.passWordGeneratedView}>
                                    <Text style={styles.passWordGeneratedViewText}>Your password is:
                                        <Text style={styles.valuePass}>
                                            {password}
                                        </Text>
                                    </Text>
                                </View>

                            )

                            }
                        </View>
                    </>
                )}
            </Formik>
        </View>



    )
}

const styles = StyleSheet.create({
    container:{
        paddingVertical:10,
        width:'95%'
    },
    actionBtn: {
        display: 'flex',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        flexDirection: 'row',
        height: 40,
        // width:'90%',
        // backgroundColor:'red'
    },
    header: {
        fontSize: 32
    },
    errorText: {
        color: 'red',
        backgroundColor: "#dbd8d8f0",
        fontSize: 16,
        position: 'absolute',
        top: -20,
        right: 20,
        padding: 6,
        borderRadius: 20,
        height: 30,
        width: '50%',
        textAlign: 'center',
        display: 'flex',
        // justifyContent:'center',
        alignItems: 'center'
    },
    generatorContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#e4f7f8ff',
        gap: 10,
        paddingHorizontal: 10,
        borderRadius: 10
    },
    inputOptions: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#e4eef0ff',
        gap: 10,
        padding: 10,
        borderRadius: 10
    },
    lengthIppass: {
        marginRight: 10
    },
    singleLineIp: {
        // display: 'flex',
        // flexDirection: 'row',
        // justifyContent: 'center',
        // alignItems: 'center',
        padding: 10,
        // // marginHorizontal: 10
        // backgroundColor:'red'
        display: 'flex',
        flexDirection:'row',
        justifyContent:'space-between'
        
    },
    even_singleLine: {
        backgroundColor: '#00000013',
        borderRadius: 10
    },
    odd_singleLine: {
        backgroundColor: '#0000007e'
    },
    actionBtnIndividual: {
        width: 120,
        height: 40,
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        marginVertical:20
    },
    bouncySelect: {
        // alignSelf: 'flex-end'
    },
    GenerateBtn: {
        backgroundColor: '#82fb60ff'
    },
    resetBtn: {
        backgroundColor: '#afadadff',
        color: 'white'
    },
    passWordGeneratedView: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 50,
        width: 300,
        marginHorizontal: 'auto',
        marginVertical: 10,
        backgroundColor: '#91f1ebff',
        borderRadius: 10
    },
    passWordGeneratedViewText: {
        fontSize: 16,
        fontWeight: 600
    },
    valuePass:{
        height:30,
        padding: 10,
        backgroundColor: '#d3d3d3d2',
        width: 'auto',
        borderRadius: 5
    }
})