import { StyleSheet, Text, View, Image ,ImageSourcePropType,Pressable, Alert, TouchableOpacity} from 'react-native'
import React, { useState } from 'react'
import { PropsWithChildren } from 'react';

import DiceOne from '../assets/One.png'
import DiceTwo from '../assets/Two.png'
import DiceThree from '../assets/Three.png'
import DiceFour from '../assets/Four.png'
import DiceFive from '../assets/Five.png'
import DiceSix from '../assets/Six.png'

type DiceProos = PropsWithChildren <{
    imageUrl: ImageSourcePropType 
}>;

const Dice = ({imageUrl} : DiceProos)=> {
    return (
         < Image style = {styles.diceImage} source={ imageUrl}/>
    )
}


export default function RollTheDice() {
    const [diceImage , setDiceImage] = useState<ImageSourcePropType>(DiceOne)
    const rolTheDiceRandom =()=>{
        let newFace = Math.floor(Math.random() * 6)
        const faceList = [DiceOne , DiceTwo , DiceThree, DiceFour, DiceFive, DiceSix]
        setDiceImage(faceList[newFace])
    } 
  return (
    <View style = {styles.container}>
      <Text style = {styles.rollDiceBtnText}>Roll The Dice</Text>
      <TouchableOpacity onPress={rolTheDiceRandom}>
        <Dice imageUrl={diceImage}/>
      </TouchableOpacity >
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF2F2',
    marginBottom : 20 , 
  },
  diceContainer: {
    margin: 12,
  },
  diceImage: {
    width: 200,
    height: 200,
    // tintColor: '#668a935a'
  },
  rollDiceBtnText: {
    paddingVertical: 10,
    borderRadius: 8,
    borderColor: '#E5E0FF',
    fontSize: 20,
    color: '#8EA7E9',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});