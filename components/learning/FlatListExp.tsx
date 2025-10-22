import { StyleSheet, Text, View, FlatList} from 'react-native'
import React from 'react'

export default function FlatListExp() {

const MyArray: string[] = ['Apple', 'Banana', 'Orange', 'Grape', 'Mango'];
const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

  return (
    <View>
      <Text>FlatList</Text>
      <FlatList
      data = {MyArray}
      renderItem = {(item )=>(
         <Text >{` ${item}`}</Text>
      )}
      keyExtractor = {(item: string , index:number) => index.toString() }
      />


      <FlatList
      data = {DATA}
      keyExtractor={ item => item.id}
      renderItem={(item)=>(
           <Text >{` ${item}`}</Text>
      )}
      />
    </View>
  )
}

const styles = StyleSheet.create({})