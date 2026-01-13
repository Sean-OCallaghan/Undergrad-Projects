import React, {useState,useEffect} from 'react'
import { ScrollView,Text, TouchableOpacity, View,SafeAreaView} from 'react-native'
import { firebase } from '../../../firebase/config'
import { StyleSheet,Alert } from 'react-native';
import IconEmail from 'react-native-vector-icons/MaterialCommunityIcons'
import Container from '../../../../Container'
import { ListItem, Avatar } from 'react-native-elements'
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';
export default function SettingsScreen(props) {

   const signOut = () => {
    Alert.alert(
        'Are you Sure you want Logout?',
        '',
        [
          {text: 'Do not Logout', onPress: () => console.log('NO Pressed'), style: 'cancel'},
          {text: 'Logout', onPress: () => firebase.auth().signOut().then(() => 
          console.log("User Has Signed out")
      )},
        ]
      );
    }

    React.useLayoutEffect(() => {
        props.navigation.setOptions({
          headerRight: () => (
            <TouchableOpacity onPress={()=> signOut()}><Text style={{color:'white',fontSize:18, padding:10}}>Logout</Text></TouchableOpacity>

          ),
        });
      }, [props.navigation]);



    return (
        <Container>

            <ScrollView> 
            <SafeAreaView>
       <Text style={{color:'#56ab2f',fontWeight:'bold',fontSize:30,marginTop:"5%",marginBottom:"5%"}}>{props.extraData.name}</Text>

      
       <View style={{marginBottom:'4%'}}>
      
      


       <View style={{flexDirection:"row"}}> 
       <IconEmail  name="email" size={20} color={"#56ab2f"}/><Text style={{color:"#222",marginLeft:10}}>{props.extraData.email}</Text>
       </View>


       </View>
       {/* <ListItem
    Component={TouchableScale}
    onPress={() => props.navigation.navigate("ChangeAgent",{agent:props.extraData.agentID,user:props.extraData,community: props.extraData.community,navigation:props.navigation})}
    containerStyle={{borderRadius:10,margin:10}}
    friction={90} //
    tension={100} // These props are passed to the parent component (here TouchableScale)
    activeScale={0.95} //
    linearGradientProps={{
      colors: ['#56ab2f', '#56ab2f'],
      start: { x: 1, y: 0 },
      end: { x: 0.2, y: 0 },
    }}
    ViewComponent={LinearGradient} // Only if no expo
  > 
    <ListItem.Content>
      <ListItem.Title style={{ color: 'white', fontWeight: 'bold' }}>
      Change Agent
      </ListItem.Title>
    </ListItem.Content>
  
    <ListItem.Chevron color="white" /> 
  </ListItem> */}
       
        </SafeAreaView>
        </ScrollView>

        </Container>

    )
}
const style = StyleSheet.create({
    hairline: {
        backgroundColor: '#222',
        height: 1,
        width: '100%',
        marginBottom:'5%'
      },
      
      loginButtonBelowText1: {
        fontFamily: 'AvenirNext-Bold',
        fontSize: 14,
        paddingHorizontal: 5,
        alignSelf: 'center',
        color: '#A2A2A2'
      },
    container:{
    resizeMode: 'contain',
    },
    item:{
      width: '50%'
    },
    progress:{
        margin:50, 
    },
    view:{
        marginBottom:200,
    },
    circle:{
        marginLeft:100,
    },
    button:{
        width:120,
        marginLeft:145
    },
    input:{
        fontSize:25
    },
    inputTitle:{
        marginRight:10,
        fontSize: 25
    },
    card:{
        borderRadius:10
    }
})