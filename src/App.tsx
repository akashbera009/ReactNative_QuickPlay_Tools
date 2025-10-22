import { StatusBar, StyleSheet, View} from 'react-native'
import React from 'react'
import PasswordGenerator from '../components/PasswordGenerator' 
import LoginFrom from '../components/LoginFrom'
import { SafeAreaView } from 'react-native-safe-area-context'
import BgChanger from '../components/BgChanger'
import RollTheDice from '../components/RollTheDice' 
import ConverterMain from '../components/CurrenyCnverter/ConverterMain'
import Index from '../components/tik-tak-toe/Index'


import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import SectionListExp from '../components/learning/SectionListExp'

export default function App() {
  return (
    <SafeAreaView>

      <StatusBar
        backgroundColor={"#16beecff"}
        barStyle="dark-content"
      //  hidden
      />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        extraScrollHeight={150}
        enableOnAndroid={true}
      >
        <View style={styles.grandFather}>
          <PasswordGenerator />

          <LoginFrom />

          <BgChanger />
          <RollTheDice />

        <ConverterMain />

        <SectionListExp/>

        <Index/>
        </View>
      </KeyboardAwareScrollView >
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  grandFather: {
    marginTop: 20,
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  }
  ,
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 100,
    alignItems: 'center',
  }

})