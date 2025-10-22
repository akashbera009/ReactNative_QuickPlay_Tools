import { StyleSheet, Text, View , Pressable , Alert} from 'react-native'
import React from 'react'

export default function PressableBtn() {
  return (
    <View>
      <Text>PressableBtn</Text>

        <Pressable style = {styles.pressBtn } 
                // onPressIn={()=> Alert.alert('pressed in ')}  
                // onPressOut={()=> Alert.alert('pressed out ')} 
                // onPress={()=> Alert.alert('on press ')} 
                onLongPress={()=> Alert.alert(' long pressed ')} 
                delayLongPress={1000}>
              <Text>Pressable </Text>
            </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
      pressBtn:{
    height:40,
    width:'50%',
    marginTop: '50%',
    backgroundColor: "#6beb72ff",
    marginHorizontal: 20,
    borderRadius:10 ,
    display: 'flex',
    justifyContent:'center',
    alignItems:'center'
  },
})