import React, { useEffect, useState,} from 'react'
import {TouchableOpacity, View,SafeAreaView} from 'react-native'
import { firebase } from '../../../firebase/config'
import { StyleSheet } from 'react-native';
import Progress from '../../../components/DisplayEscrow/progressBar'
import {Card, Text} from 'react-native-elements'
import Container from '../../../../Container'
import styles from '../../../../masterStyling'
import Icon from 'react-native-vector-icons/Feather'
import Countdown from '../../../components/DisplayEscrow/countdown'
import { FlatGrid } from 'react-native-super-grid';
import { Badge} from 'react-native-elements'
function HomeScreen(props) {

    const[escrow, setEscrow] = useState([]);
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
    const onNotificationPress = () => {
      props.navigation.navigate('Notification Center');
    }
   
    useEffect(() => {
      var subscribe = firebase.firestore().collection("notifications").doc(props.extraData.id).onSnapshot(documentSnapshot => {
        var temp = 0;
          for(var i = 0; i<documentSnapshot.data().notifications.length; i++){
              if(documentSnapshot.data().notifications[i].seen == false){
                temp = temp + 1;
              }
          }
          displayHeader(temp)
        })
        var subscriber;
              subscriber = firebase.firestore().collection('escrow').doc(props.extraData.id).onSnapshot(documentSnapshot => {
                if(documentSnapshot.data().escrow.length != undefined){
                  setEscrow(documentSnapshot.data().escrow)
                }else{
                  return
                }
                    })
  return () => {subscriber(),subscribe()};
  
  },[],1)

        if(props.notificationToken != undefined && props.extraData.notificationToken == ""){ 
        firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:props.notificationToken});
        }else if(props.notificationToken == undefined){
            firebase.firestore().collection("users").doc(props.extraData.id).update({notificationToken:""});
        }
   
        const navigateCalender = (index) => {
            props.navigation.navigate('Calender', {index: index,user: props.extraData})
          
        }

        
    const onSettingsPress = () => {
        props.navigation.navigate('Profile');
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
       <SafeAreaView style={{flex:1}}>  
           <View style={{marginTop:'8%'}}>
           
        <View style={{justifyContent:"left",alignItems:'left'}}>
          <Text style={styles.MainHeader}>VistaTracker</Text>
          <View style={styles.hairline} />
          {escrow.length == 0? <Text style={styles.SubHeader}>You have no Escrows, Contact your Agent</Text> : null}
          </View>
             </View>
            


 
<FlatGrid
   itemDimension={200}
   data={escrow}
   style={style.gridView}
   spacing={10}
   automaticallyAdjustContentInsets={true}
   renderItem={({ item,index }) => (
       <TouchableOpacity onPress={() =>  navigateCalender(index)}>
     <Card containerStyle={{borderRadius: 15,margin:0,borderColor:"#56ab2f",borderWidth:3}}> 
     {item.address =="" ?
     <Text style={styles.SubHeader}>Tracker Has not Started</Text>
   :<Text style={styles.SubHeader}>{item.address}</Text>}
     <View style={styles.hairline}></View>
     <View style={{flexDirection:"col",marginTop:20}}> 
     <Countdown  progress={true} id={props.extraData.id} index={index}/>
     <Progress userID={props.extraData.id} AdminHome={false} name={props.extraData.fullName} index={index} UserHomePage={true}/>
     </View>
     </Card> 
     </TouchableOpacity>
   )}
 />  
 

 </SafeAreaView>
                
      
       
    </Container>
    )
}



export default (HomeScreen)




const style = StyleSheet.create({
  input: {
    height: 48,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: 'white',
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 30,
    marginRight: 30,
    paddingLeft: 16
},
    container:{
    borderRadius:20,
    backgroundColor:"white",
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
    gridView: {
        marginTop: 5,
        flex: 1,
      },
      itemContainer: {
        justifyContent: 'flex-end',
        borderRadius: 5,
        padding: 10,
        height: 150,
      },
      itemName: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '600',
      },
      itemCode: {
        fontWeight: '600',
        fontSize: 12,
        color: '#fff',
      },
})
