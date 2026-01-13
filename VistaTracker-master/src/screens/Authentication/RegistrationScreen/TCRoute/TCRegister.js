import React, { useState} from 'react'
import {StyleSheet,Text,Modal,TextInput, TouchableOpacity, View} from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from '../styles';
import Container from '../../../../../Container'
import { firebase } from '../../../../firebase/config'
export default function TCRegistration({navigation}) {

    const [companyCode, setCompanyCode] = useState('')
    const [community, setCommunity] = useState('')
    const [communityID, setCommunityID] = useState('')

    const [modalVisible, setModalVisible] = useState(false);

    const checkAccessCode = () => {
        return firebase.firestore().collection("communities").where("agentPasswordCode","==", companyCode).get().then((doc) => {
                 if(doc.empty){
                     return false;
                 }else{
                     doc.forEach((doc) => {
                         setCommunity(doc.data());
                         setCommunityID(doc.id);
                     })
                     return true
                 }
           })
     }

     const SuccessModal = (name) => {
         return (
            <Modal
            animationType="slide"
            transparent={true}
            style={styling.view}
            visible={modalVisible}
            onRequestClose={() => {
              Alert.alert("Modal has been closed.");
              setModalVisible(!modalVisible);
            }}
          >
            <View style={styling.centeredView}>
              <View style={styling.modalView}>
              <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,}}>{community.companyName}</Text>
             <Text style={{fontSize: 18,}}>Is this correct?</Text>
             <View style={{flexDirection:"row"}}> 
                <TouchableOpacity
                  style={[styling.button, styling.buttonClose]}
                  onPress={() => {setModalVisible(!modalVisible),navigation.navigate("Registration", {community: communityID, type: "TC",navigation:navigation})}}
                >
                  <Text style={styling.textStyle}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styling.button, styling.buttonClose]}
                  onPress={() => {setModalVisible(!modalVisible),setCompanyCode("")}}
                >
                  <Text style={styling.textStyle}>No</Text>
                </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
         )
     }
     
 async function findCommunity(companyCode){
 var checkCommunity = await checkAccessCode()
 if(checkCommunity == false){
     alert("Community Not Found");
     return
 }else{
     setModalVisible(!modalVisible);
 }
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
        padding:12,}}>Find your Community</Text>
        <Text style={{fontSize: 13,}}>Enter the agent code given to you by your Broker</Text>
        </View>
        <SuccessModal/>
                <TextInput
                    style={styles.input}
                    placeholder='Company Agent Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setCompanyCode(text)}
                    value={companyCode}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                 <TouchableOpacity
                style={styles.button}
                onPress={() => findCommunity()}>
                <Text style={styles.buttonTitle}>Find Community</Text>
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
    margin:10,
    borderRadius: 20,
    padding: 20,
    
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