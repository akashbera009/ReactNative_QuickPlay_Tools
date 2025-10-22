import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'

export default function BgChanger() {
    const [myColor, setColor] = useState('#ffffff')
    const [myColorSQ, setColorSQ] = useState('#f06969ff')
    const [myColorTR, setColorTR] = useState('#c1fd59ff')
    const [myColorCIR, setColorCIR] = useState('#7ae1f8ff')
    const [myColorCIR2, setColorCIR2] = useState('#f58dcaff')

    const colourChanger = () => {
        const listCol = '0123456789ABCDEF';
        let newCol = '#'
        for (let i = 0; i < 8; i++) {
            newCol += listCol[Math.floor(Math.random() * listCol.length)]

        }
        let SQcol = '#'
        for (let i = 0; i < 8; i++) {
            SQcol += listCol[Math.floor(Math.random() * listCol.length)]

        }
        let CIRcol = '#'
        for (let i = 0; i < 8; i++) {
            CIRcol += listCol[Math.floor(Math.random() * listCol.length)]

        }
        let CIRcol2 = '#'
        for (let i = 0; i < 8; i++) {
            CIRcol2 += listCol[Math.floor(Math.random() * listCol.length)]

        }
        let TRcol = '#'
        for (let i = 0; i < 8; i++) {
            TRcol += listCol[Math.floor(Math.random() * listCol.length)]

        }

        setColor(newCol)
        setColorSQ(SQcol)
        setColorCIR(CIRcol)
        setColorCIR2(CIRcol2)
        setColorTR(TRcol)
        // Alert.alert(newCol)
    }
    return (
        <View style={[styles.parentDiv, { backgroundColor: myColor }]}>
            <TouchableOpacity onPress={colourChanger} activeOpacity={.7} >
                <View style={styles.bgChangerBtn}>

                    <Text style={styles.bgChangerBtnTxt} >Change colour </Text>
                </View>
            </TouchableOpacity>
            <View style={[styles.triangleUp, { borderBottomColor: myColorTR }]} />
            <View style={[styles.square, { backgroundColor: myColorSQ }]} />
            <View style={[styles.circle, { backgroundColor: myColorCIR }]} />
            <View style={[styles.circle2, { backgroundColor: myColorCIR2 }]} />

        </View>
    )
}

const styles = StyleSheet.create({
    parentDiv: {
        width: '100%',
        height: 300,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderStyle: 'dashed'
    },
    bgChangerBtn: {
        height: 50,
        width: 120,
        backgroundColor: 'rgba(113, 215, 249, 0.82)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        padding: 5,
        boxShadow: '6px 6px 15px rgba(30, 13, 13, 0.58)',
        position:'relative',
        zIndex: 100
    },
    bgChangerBtnTxt: {
        fontWeight: 700
    },
    triangleUp: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 50,
        borderRightWidth: 50,
        borderBottomWidth: 80,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        // borderBottomColor: 'red',
        position: 'absolute',
        left: 10,
        top: 10,
        // borderWidth: 1,
        boxShadow: '0 0'
        // border:'1px solid black'
    },
    square: {
        width: 100,
        height: 100,
        // backgroundColor: 'blue',
        position: 'absolute',
        bottom: 10,
        right: 30,
        borderRadius: 20,
        boxShadow: '0px 0px 10px black '
    },
    circle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        // backgroundColor: 'green',
        position: 'absolute',
        left: 50,
        bottom: 20,
        boxShadow: '0px 0px 10px black '
    },
    circle2: {
        width: 80,
        height: 80,
        borderRadius: 50,
        position: 'absolute',
        right: 100,
        top:60,
        zIndex:1,
        boxShadow: '0px 0px 10px black'
    }
})