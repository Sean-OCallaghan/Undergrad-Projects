import React, { useState } from 'react'
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './styles';
import { firebase } from '../../../firebase/config'
import Container from '../../../../Container'
export default function ForgotPassword() {
    const [email, setEmail] = useState('')
    const sendEmail = () => {
        var auth = firebase.auth();
        auth.sendPasswordResetEmail(email).then(function() {
          }).catch(function(error) {
            console.log(error)
          });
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
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => sendEmail()}>
                    <Text style={styles.buttonTitle}>Reset Password</Text>
                </TouchableOpacity>
            </KeyboardAwareScrollView>
        </Container>
    )
}