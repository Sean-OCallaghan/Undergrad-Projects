import React, { useState,useEffect} from 'react'
import {  Text, TouchableOpacity, View,StyleSheet,Modal } from 'react-native'
import { firebase } from '../../../firebase/config'
import DisplayAgents from "../../../components/DisplayUsers/displayAgents"
import Container from '../../../../Container';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import IconSettings from 'react-native-vector-icons/Feather'
import IconNotifications from 'react-native-vector-icons/Feather'
import styles from '../../../../masterStyling'
import { Badge} from 'react-native-elements'


export default function BrokerDashboard(props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
   if(props.notificationToken != undefined && props.extraData.notificationToken == ""){ 
        firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:props.notificationToken});
        }else if(props.notificationToken == undefined){
            firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:""});
        }

        const onNotificationPress = () => {
          props.navigation.navigate('Notification Center');
        }
        
        useEffect(() => {
          var subscriber = firebase.firestore().collection("notifications").doc(props.extraData.id).onSnapshot(documentSnapshot => {
          var temp = 0;
            for(var i = 0; i<documentSnapshot.data().notifications.length; i++){
                if(documentSnapshot.data().notifications[i].seen == false){
                  temp = temp + 1;
                }
            }
            displayHeader(temp)
          })
      
              return () => subscriber();
              },[],1)
      const displayHeader = (x) => { 
              props.navigation.setOptions({
                headerRight: () => (
                <View style={{flexDirection:"row"}}>
                  <View>
                  <TouchableOpacity onPress={() => onNotificationPress()}>
                    <IconNotifications name="bell" size={25} color={"white"} style={{padding:10}}/>
                  </TouchableOpacity>
                  {x > 0 ? 
                  <Badge value={x} status="error" containerStyle={{ position: 'absolute', top: -2, right: -1 }}/>
                  : null }
                  </View>
                   <TouchableOpacity onPress={() => onSettingsPress()}>
                    <IconNotifications name="user" size={25} color={"white"} style={{padding:10}}/>
                  </TouchableOpacity>
                  </View>
                ),
              });
            }


  
     
  const onSettingsPress = () => {
    props.navigation.navigate('Settings');
  }
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => onSettingsPress()}><IconSettings name="user" size={25} color={"white"} style={{padding:10}}/>
        </TouchableOpacity>
      ),
    }); 
  }, [props.navigation]);
    return (
        <Container> 
       <View style={{justifyContent:"left",alignItems:'left',marginTop:"5%"}}>
         <View style={{flexDirection:"row"}}> 
          <Text style={styles.MainHeader}>Your Agents</Text>
            </View>
          <View style={styles.hairline} /> 
          </View>
          
      
          <View style={{flex:1}}> 
          <DisplayAgents user={props.extraData}  navigation={props.navigation}/>
      </View>
      
      
     </Container> 
    )
}

const styling = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blurredImage: {
    width: 192,
    height: 192,
  },
  nonBlurredContent: {
    alignItems: 'center',
    justifyContent: 'center',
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
  dropdown_2: {
    alignSelf: 'flex-end',
    width: 150,
    right: 5,
    borderWidth: 0,
    borderRadius: 3,
    backgroundColor: '#56ab2f',
  },
  dropdown_2_text: {
    marginVertical: 10,
    marginHorizontal: 6,
    fontSize: 15,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  dropdown_2_dropdown: {
    width: 150,
    height: 140,
    borderColor: '#56ab2f',
    borderWidth: 2,
    borderRadius: 3,
  },
  dropdown_2_row: {
    flexDirection: 'row',
    height: 40,
    alignItems: 'center',
  },
  dropdown_2_image: {
    marginLeft: 4,
    width: 30,
    height: 30,
  },
  dropdown_2_row_text: {
    marginHorizontal: 4,
    fontSize: 16,
    color: 'navy',
    textAlignVertical: 'center',
  },
  dropdown_2_separator: {
    height: 1,
    backgroundColor: 'cornflowerblue',
  },
  
});