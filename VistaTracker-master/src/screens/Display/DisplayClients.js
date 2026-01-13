import React, { useEffect,useState} from 'react'
import { Text,TouchableOpacity, View,StyleSheet} from 'react-native'
import {firebase} from '../../firebase/config'
import DisplayUsers from "../../components/DisplayUsers/displayUsers"
import DisplayArchivedClients from "../../components/DisplayUsers/displayArchivedClients"

import Container from '../../../Container';
import Icon from 'react-native-vector-icons/Feather'
import { Badge,ButtonGroup} from 'react-native-elements'
import styles from '../../../masterStyling'

export default function DisplayClients(props, { route, navigation }) {
  const [clientView, setClientView] = useState(0);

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
          <Text style={styles.MainHeader}>Your Clients</Text>
          <View style={styles.hairline} /> 
          </View>

          {clientView == 0 ? 
      <DisplayUsers user={props.extraData} id={props.extraData.id} navigation={props.navigation}/> 
      :<DisplayArchivedClients user={props.extraData} id={props.extraData.id} navigation={props.navigation} archive={true}/> 
    } 
    {props.extraData.type != "TC" ? 
    <View style={{marginTop:"auto"}}> 
      <ButtonGroup
        buttons={["Active Clients", "Archived Clients"]}
        selectedIndex={clientView}
        selectedButtonStyle={{backgroundColor:"#56ab2f"}}
        onPress={(value) => {
          setClientView(value);
        }}
        containerStyle={{ marginBottom: 20,borderRadius:10 }}
      />
      </View>
      : null }
    </Container>
  )
}
