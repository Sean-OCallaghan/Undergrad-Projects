import React, { useState} from 'react'
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './styles';
import Container from '../../../../Container'
import {registerUserAccount,registerAgentAccount,registerTCAccount} from './registerAccount';
export default function RegistrationScreen(props) {

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhoneNumber] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')


    const userInfo= {
        name: fullName,
        password:password,
        email: email,
        phone:phone,

    }

      const canRegister = () => {
        if (phone =="") {
            alert("Please Enter a Phone Number")
            return false
        }
        if (phone.length != 10) {
            alert("Please enter your 10 digit Number")
            return false
        } 
        if(fullName ==""){
            alert("Please enter your Name")
            return false
        }
        if (password !== confirmPassword) {
            alert("Passwords don't match.")
            return false
        }
        return true
      }
function onRegisterPress(){
    if(props.route.params.type == "client"){ 
        if(canRegister() == true){ 
            registerUserAccount(props.route.params.community,props.route.params.agent,userInfo)
}
    }
    if(props.route.params.type == "broker"){ 
        if(canRegister() == true){ 
            props.route.params.navigation.navigate("CommunityRegistration", {user:userInfo})
}
    }

    if(props.route.params.type == "agent"){ 
        if(canRegister() == true){ 
            registerAgentAccount(props.route.params.community,userInfo)
}
    }
     if(props.route.params.type == "TC"){ 
        if(canRegister() == true){ 
            registerTCAccount(props.route.params.community,userInfo)
}
    }

    }   





   
    return (
        <Container> 
        <View style={styles.container}>
            <KeyboardAwareScrollView
                style={{ flex: 1, width: '100%' }}
                keyboardShouldPersistTaps="always">
                    <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
        <Image style={{height:150,resizeMode:"contain"}} source={require('../../../../assets/vistamain.png')}/>
        </View>
                <TextInput
                    style={styles.input}
                    placeholder='Full Name'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setFullName(text)}
                    value={fullName}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder='E-mail'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setEmail(text)}
                    value={email}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder='Phone Number'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setPhoneNumber(text)}
                    value={phone}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                    keyboardType='numeric'
                />
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#aaaaaa"
                    secureTextEntry
                    placeholder='Password'
                    onChangeText={(text) => setPassword(text)}
                    value={password}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#aaaaaa"
                    secureTextEntry
                    placeholder='Confirm Password'
                    onChangeText={(text) => setConfirmPassword(text)}
                    value={confirmPassword}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => onRegisterPress()}>
                    <Text style={styles.buttonTitle}>Create account</Text>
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
