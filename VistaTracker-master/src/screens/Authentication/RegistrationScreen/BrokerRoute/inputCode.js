import React, { useState } from 'react'
import {StyleSheet,Text,Modal,TextInput, TouchableOpacity, View} from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from '../styles';
import Container from '../../../../../Container'
import { firebase } from '../../../../firebase/config'
import {Button} from 'react-native-elements'
export default function InputCode({navigation,props}) {

    const [accessCode, setAccessCode] = useState('')



    const checkAccessCode = () => {
        return firebase.firestore().collection("accessCode").doc("vista").get().then((doc) => {
                 if(doc.data().code != accessCode){
                     alert("Incorrect Code")
                     return false;
                 }else{
                     navigation.navigate("Registration",{type:"broker", navigation: navigation})
                     return true
                 }
           })
     }
    
   
    return (
        <Container> 
        <View style={styles.container}>
            <KeyboardAwareScrollView
                style={{ flex: 1, width: '100%' }}
                keyboardShouldPersistTaps="always">
                    <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
        <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,}}>Create Community</Text>
                <Text style={{fontSize: 13,}}>Enter the access code</Text>

        </View>
                <TextInput
                    style={styles.input}
                    placeholder='Enter Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setAccessCode(text)}
                    value={accessCode}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                 <TouchableOpacity
                style={styles.button}
                onPress={() => checkAccessCode()}>
                <Text style={styles.buttonTitle}>Next</Text>
            </TouchableOpacity>
            </KeyboardAwareScrollView>
        </View>


       
        </Container>
    )
}

const styling = StyleSheet.create({
    view: {
        justifyContent: 'flex-end',
        margin: 0,
      },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  button: {
    borderRadius: 20,
    padding: 20,
    margin:10
  },
  buttonOpen: {
    backgroundColor: "#56ab2f",
  },
  buttonClose: {
    backgroundColor: "#56ab2f",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  }
});