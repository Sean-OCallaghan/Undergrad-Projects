import React, { useEffect, useState, Component } from 'react'
import { FlatList, Keyboard, Text,TextInput, TouchableOpacity, View,Image,StyleSheet,Alert,TouchableHighlight} from 'react-native'
import { firebase } from '../../firebase/config'
import Container from '../../../Container';
import styles from '../../../masterStyling'
import {Card} from 'react-native-elements'
import Icon from 'react-native-vector-icons/Feather'
import Swipeable from 'react-native-swipeable-row';
import TimeAgo from 'react-native-timeago';


export default function NotificationCenter(props) {

    const [notifications, setNotifications] = useState([])
    const [dateSent, CalculateSentDate] = useState();

    var temp = notifications


   

    const button = (id,index) => {
      Alert.alert(
        'Are you Sure you want to delete this Escrow?',
        '',
        [
          {text: 'Do not Delete', onPress: () => console.log(index), style: 'cancel'},
          {text: 'Yes Delete', onPress: () => deleteNotification(id,index)},
        ]
      );
    }
    const deleteNotification = (id,index) => {
      var array = notifications;
      if(index == 0){
        array.shift()
      }else{
      array.splice(index,1)
      }
    console.log('Notification deleted!'); 
      firebase.
       firestore()
      .collection('notifications')
      .doc(props.extraData.id)
      .update({
          notifications: array,
      })
      .then(() => {
      console.log("NotificationDeleted")
      });
      setNotifications(array);
    }
    
    
        useEffect(() => {
         

      const subscriber = firebase.firestore().collection("notifications").doc(props.extraData.id).onSnapshot(documentSnapshot => {
      var array = documentSnapshot.data().notifications;
        for(var i = 0; i < array.length; i++){
          array[i].seen = true;
        }
        firebase.firestore().collection('notifications').doc(props.extraData.id).update({notifications: array,})
        setNotifications(documentSnapshot.data().notifications.sort((a, b) => (a.dateSent < b.dateSent) ? 1 : -1))
        })
        return () => subscriber();
        },[],1)

        const CalculateTime = (x) => {
            const temp =  new Date(x).toDateString()
            return temp;
        }

        const Item = ({title,description,dateSent,index,sendDate,address}) => (


<View style={styles.item}>
              <Card containerStyle={{borderRadius:10}}>
              <View style={{flexDirection:"row",marginBottom:15}}>
                <View  style={{flexDirection:"col",flex:1}}>  
              <Text style={styles.NotificationHeader}>{address}</Text>
              <Text style={styles.NotificationHeader}>{title}</Text>
              <TimeAgo time={new Date(dateSent)} style={{fontSize:9}}/>
              </View>
              <TouchableOpacity onPress={() => button(props.userID,index)}> 
            <Icon  name="trash" size={20} color={"red"} /> 
            </TouchableOpacity>
              </View> 
              <View style={styling.hairline}/>
              <Text style={styles.title}>{description}</Text>   
              {sendDate != null ? 
              <View style={{flexDirection:"row",alignSelf:"flex-end"}}> 
             <Text>Due </Text> 
             
             <TimeAgo time={new Date(sendDate)} />

             </View>
             : null }
              </Card>
            </View>
          );

        const renderItem = ({ item,index }) => (
            <Item index={index} title={item.title} description={item.description} dateSent={item.dateSent} sendDate={item.sendDate} address={item.address}/>
          );
  
    return (
        <Container> 
          {notifications.length == 0 ? <Text style={styles.SubHeader}> You have no notifications</Text> : 
          
          <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={item => item.description}
      />
          }
      
    </Container>
    )
}

const styling = StyleSheet.create({
  hairline: {
    backgroundColor: '#222',
    height: 1,
    width: '100%',
    marginBottom:10,
  },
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
