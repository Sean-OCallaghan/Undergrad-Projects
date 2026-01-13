import React, { useState} from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from '../styles';
import { firebase } from '../../../../firebase/config'
import Container from '../../../../../Container'
import {registerBrokerAccount} from '../registerAccount';
export default function CommunityRegistration(props) {

    const [publicAccessCode, setPublicAccessCode] = useState('')
    const [password, setAgentPassword] = useState('')
    const [companyName, setCompanyName] = useState('')
    

    const brokerCommunityData={
        agentLimit: 10,
        agents: [],
        clients:[],
        TC:[],
        publicAccessCode: publicAccessCode,
        agentPasswordCode: password,
        companyName: companyName,
        brokerName: props.route.params.user.name,
        brokerEmail: props.route.params.user.email
    }

    const checkPublicAccessCode = () => {
        return firebase.firestore().collection("communities").where("publicAccessCode" ,"==", publicAccessCode).get().then((doc) => {
            if(!doc.empty){
                return true;
            }else{
                return false;
            }
        })
    }

    const checkAgentAccessCode = () => {
        return firebase.firestore().collection("communities").where("agentPasswordCode" ,"==", password).get().then((doc) => {
            if(!doc.empty){
                return true;
            }else{
                return false;
            }
        })
    }
    

    async function onBrokerCreate(){
        if(publicAccessCode == ""){
            alert("Please Provide a Public Access Code")
            return
        }
        if(password== ""){
            alert("Please Provide a Password for your agents")
            return
        }
        if(companyName == ""){
            alert("Please Provide a Company Name")
            return
        }

        var checkPublic = await checkPublicAccessCode();
        var checkAgent =  await checkAgentAccessCode()
       

         if(checkPublic || checkAgent){
            alert("One of your access Codes is not available, try again")
             return;
         }

        
        registerBrokerAccount(brokerCommunityData,props.route.params.user);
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
        </View>
                <TextInput
                    style={styles.input}
                    placeholder='Company Name'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setCompanyName(text)}
                    value={companyName}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                 <TextInput
                    style={styles.input}
                    placeholder='Public Access Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setPublicAccessCode(text)}
                    value={publicAccessCode}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder='Agent Invite Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setAgentPassword(text)}
                    value={password}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <View style={{justifyContent:'center',alignItems:'center',marginBottom:10}}> 
</View>
                 <TouchableOpacity
                style={styles.button}
                onPress={() => onBrokerCreate()}>
                <Text style={styles.buttonTitle}>Register Account</Text>
            </TouchableOpacity>
            </KeyboardAwareScrollView>
             <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",justifyContent:'flex-end'}}> 
            <Text>Chad Phillips</Text>
        <Text>DRE# 01747099</Text>
        </View>
        </View>


       
        </Container>
    )
}
