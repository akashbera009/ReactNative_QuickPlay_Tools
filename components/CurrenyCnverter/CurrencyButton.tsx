import { StyleSheet, Text, View, Image, ImageSourcePropType } from 'react-native'
import React from 'react'
import { PropsWithChildren } from 'react'

type CountryType = PropsWithChildren<{
  name: string,
  flag: string,
  symbol: string
}>
export default function CountryCard(country: CountryType) {
  return (
    <View style={styles.buttonContainer}>
      <Text style={styles.country}>{country.name} </Text>
      <Text style={styles.flag}>{country.flag} </Text>
      <Text style={styles.symbol}>{country.symbol} </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  buttonContainer: {
    // backgroundColor:'red',
    alignItems: 'center',
  },
  flag: {
    fontSize: 28,
    color: "#FFFFFF",
    marginBottom: 4
  },
  country: {
    fontSize: 14,
    color: "#2d3436",

  },
  symbol:{
    color:'#fffdfdff',
    fontSize:20
  }
})