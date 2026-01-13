import React, { useState,useEffect } from 'react'
import {Text, TouchableOpacity, View,StyleSheet } from 'react-native'
import { firebase } from '../../../firebase/config'
import Container from '../../../../Container';
import Icon from 'react-native-vector-icons/Feather'
import styles from '../../../../masterStyling'
import LottieView from 'lottie-react-native';
import DisplayBrokerAnalytics from '../../../components/Analytics/DisplayBrokerAnalytics'
import { Badge} from 'react-native-elements'
import { ButtonGroup } from 'react-native-elements'
import DisplayAgentAnalytics from '../../../components/Analytics/DisplayAgentAnalytics';
export default function BrokerAnalytics(props) {
  const [analyticsView, setAnalyticView] = useState(0);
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
          if(documentSnapshot.data().notifications != undefined){
            for(var i = 0; i<documentSnapshot.data().notifications.length; i++){
              if(documentSnapshot.data().notifications[i].seen == false){
                temp = temp + 1;
              }
            }
            displayHeader(temp)
        }else{
          return
        }
        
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
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => onSettingsPress()}><Icon name="user" size={25} color={"white"} style={{padding:10}}/>
        </TouchableOpacity>
      ),
    });
  }, [props.navigation]);
    return (
        <Container> 
       <View style={{justifyContent:"left",alignItems:'left',marginTop:"5%"}}>
          <Text style={styles.MainHeader}>Broker Dashboard</Text>
          <View style={styles.hairline} /> 
          </View>
          <View style={{flex:1}}>
 
          {analyticsView == 0 ?
          <DisplayBrokerAnalytics navigation={props.navigation} user={props.extraData}/>
          : null }
           {analyticsView == 1 ?
          <DisplayAgentAnalytics navigation={props.navigation} user={props.extraData}/>
          : null }
      </View>

      <ButtonGroup
        buttons={["All Client's", "Your Clients"]}
        selectedIndex={analyticsView}
        selectedButtonStyle={{backgroundColor:"#56ab2f"}}
        onPress={(value) => {
          setAnalyticView(value);
        }}
        containerStyle={{ marginBottom: 20,borderRadius:10 }}
      />
      
        
     </Container> 
    )
}
