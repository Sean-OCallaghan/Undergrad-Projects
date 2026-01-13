import React, { useState } from 'react'
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './styles';
import { firebase } from '../../../firebase/config'
import Container from '../../../../Container'
export default function LoginScreen({navigation}) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onFooterLinkPress = () => {
        navigation.navigate('SelectType')
    }
    const onPasswordLinkPress = () => {
        navigation.navigate('ForgotPassword')
    }
    const onLoginPress = () => {
        firebase
            .auth()
            .signInWithEmailAndPassword(email, password)
            .then((response) => {
                const uid = response.user.uid
                const usersRef = firebase.firestore().collection('users')
                usersRef
                    .doc(uid)
                    .get()
                    .then(firestoreDocument => {
                        if (!firestoreDocument.exists) {
                            alert("User does not exist anymore.")
                            return;
                        }
                        const user = firestoreDocument.data()
                    })
         })
            .catch(error => {
                alert(error)
            })
    }

    return (
        <Container> 
             
      
            <KeyboardAwareScrollView
                style={{ flex: 1, width: '100%' }}
                keyboardShouldPersistTaps="always">
 
              
        <View style={{justifyContent:'center',alignItems:'center',marginTop:"16%",marginBottom:"8%"}}> 
        <Image style={{height:150,resizeMode:"contain"}} source={require('../../../../assets/vistamain.png')}/>
        </View>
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
                    placeholderTextColor="#aaaaaa"
                    secureTextEntry
                    placeholder='Password'
                    onChangeText={(text) => setPassword(text)}
                    value={password}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => onLoginPress()}>
                    <Text style={styles.buttonTitle}>Log in</Text>
                </TouchableOpacity>
                <View style={styles.footerView}>
                    <Text style={styles.footerText}>Don't have an account? <Text onPress={onFooterLinkPress} style={styles.footerLink}>Sign up</Text></Text>
                </View>
                <View style={styles.footerView}>
                     <Text onPress={onPasswordLinkPress} style={styles.footerLink}>Forgot Password</Text>
                </View>
            </KeyboardAwareScrollView>
        
       
            <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",justifyContent:'flex-end'}}> 
        <Text>Chad Phillips</Text>
        <Text>DRE# 01747099</Text>
        </View>
        </Container>
    )
}