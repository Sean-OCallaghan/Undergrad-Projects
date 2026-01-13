import React, { useEffect} from 'react'
import { Text,TouchableOpacity, View,StyleSheet} from 'react-native'
import { firebase } from '../../../firebase/config'
import DisplayUsers from "../../../components/DisplayUsers/displayUsers"
import Container from '../../../../Container';
import Icon from 'react-native-vector-icons/Feather'
import styles from '../../../../masterStyling'
import axios from 'axios';
import { ScrollView } from 'react-native';
import { Badge} from 'react-native-elements'
import DisplayAgentAnalytics from '../../../components/Analytics/DisplayAgentAnalytics';
export default function AdminHomePage(props) {

   if(props.notificationToken != undefined && props.extraData.notificationToken == ""){ 
        firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:props.notificationToken});
        firebase.firestore().collection("notifications").doc(props.extraData.id).update({notificationToken:props.notificationToken});
        }else if(props.notificationToken == undefined){
            firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:""});
            firebase.firestore().collection("notifications").doc(props.extraData.id).update({notificationToken:""});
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
              <Icon name="bell" size={25} color={"white"} style={{padding:10}}/>
            </TouchableOpacity>
            {x > 0 ? 
            <Badge value={x} status="error" containerStyle={{ position: 'absolute', top: -2, right: -1 }}/>
            : null }
            </View>
             <TouchableOpacity onPress={() => onSettingsPress()}>
              <Icon name="user" size={25} color={"white"} style={{padding:10}}/>
            </TouchableOpacity>
            </View>
          ),
        });
      }

  const onSettingsPress = () => {
    props.navigation.navigate('Settings');
  }
  const onNotificationPress = () => {
    props.navigation.navigate('Notification Center');
  }
  


    return (
        <Container> 
       <View style={{justifyContent:"left",alignItems:'left',marginTop:"5%"}}>
          <Text style={styles.MainHeader}>Dashboard</Text>
          <View style={styles.hairline} /> 
          </View>
          <DisplayAgentAnalytics navigation={props.navigation} user={props.extraData}/>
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
});
