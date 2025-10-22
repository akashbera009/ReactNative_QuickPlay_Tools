import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Alert } from 'react-native'
import React, { useState } from 'react'

import { currencyByRupee } from './constants'
import CurrencyButton from './CurrencyButton'

export default function ConverterMain() {
  const [inputVal, setInputVal] = useState('')
  const [resValue, setResValue] = useState('')
  const [targetCurrency, setTargetCurrency] = useState('')

  const buttonPressed = (targetValue: Currency) => {
    if (!inputVal) {
      Alert.alert("cant be empty ")
    }
    let inputAmount = parseFloat(inputVal)
    if (!isNaN(inputAmount)) {
      let convertedAmount = inputAmount * targetValue.value;
      const res = `${targetValue.symbol} ${convertedAmount.toFixed(2)}`
      setResValue(res)
      setTargetCurrency(targetValue.name)
    } else {

      Alert.alert("not a number")
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Currency Converter</Text>
      <View style={styles.topContainer}>
        <View style={styles.rupeesContainer}>
          <Text style={styles.rupee}>₹</Text>
          <TextInput
            value={inputVal}
            onChangeText={setInputVal}
            style={styles.inputAmountField}
            clearButtonMode='always'// ios only okk
            maxLength={14}
            keyboardType='number-pad'
            placeholder='Enter amount in rupee'
          />
        </View>
        {resValue && (
          <Text style={styles.resultTxt}>{resValue} </Text>
        )}
      </View>

      <View style={styles.bottomContainer}>
        <FlatList
          numColumns={3}
          data={currencyByRupee}
          keyExtractor={item => item.name}
          renderItem={({ item }) => (
            <Pressable onPress={() => buttonPressed(item)}
              style={[
                styles.button,
                targetCurrency == item.name && styles.selected
              ]}>
              <CurrencyButton {...item} />
            </Pressable>
          )}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#ebfbd1ff',
    paddingVertical: 20
  },
  header: {
    textAlign: 'center'
  },
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  resultTxt: {
    fontSize: 32,
    color: '#000000',
    fontWeight: '800',
  },
  rupee: {
    marginRight: 8,

    fontSize: 22,
    color: '#000000',
    fontWeight: '800',
  },
  rupeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputAmountField: {
    height: 40,
    width: 300,
    padding: 8,
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  bottomContainer: {
    flex: 3,
  },
  button: {
    flex: 1,

    margin: 12,
    height: 60,

    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  selected: {
    backgroundColor: '#ffeaa7',
  },
});