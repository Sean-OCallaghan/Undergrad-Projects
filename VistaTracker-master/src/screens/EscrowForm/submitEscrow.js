
import React, { useState,useEffect } from 'react'
import {Text,TouchableOpacity, View,ScrollView} from 'react-native'
import Container from '../../../Container'
import { firebase } from '../../firebase/config'
import { ListItem, Avatar, PricingCard, colors} from 'react-native-elements'
import styles from '../Authentication/RegistrationScreen/styles';
import { formatNumber } from 'react-native-currency-input';
import escrowtemp from '../Authentication/RegistrationScreen/escrowList'

export default function ChooseTC(props) {
    const [info, setInfo] = useState([]); // can also be null
    const [clients, setTCClients] = useState([]); // can also be null
    useEffect(() => {
         firebase.firestore().collection('escrow').doc(props.route.params.id).get().then(documentSnapshot => {
          setInfo(documentSnapshot.data())
      })
      if(props.route.params.TCName != "None"){ 
      firebase.firestore().collection("users").doc(props.route.params.TCID).get().then((document) => {
        setTCClients(document.data().clients);
      })
    }
      },[],1)

      const formattedValue = formatNumber(props.route.params.price, {
        separator: ',',
        prefix: '$',
        delimiter: ',',
        signPosition: 'beforePrefix',
      })
      

    const onEscrowPress = () => {  
       
        
    props.navigation.navigate('DisplayClientEscrows');
  
    
  
   
   if(props.route.params.newEscrow == true || props.route.params.newEscrow == undefined){ 
     
    escrowtemp[0].address = props.route.params.address;
    escrowtemp[0].escrowDays = parseInt(props.route.params.days);
    escrowtemp[0].escrowStart = true;
    escrowtemp[0].startTime = props.route.params.begin;
    if(props.route.params.TC != "None"){
        escrowtemp[0].transactionCoordinator = props.route.params.TCID;
    }else{
        escrowtemp[0].transactionCoordinator = props.route.params.TCID;
    }
    
    escrowtemp[0].price = props.route.params.price;
    escrowtemp[0].commission = props.route.params.commission;
    info.escrow.push(escrowtemp[0])
   }else{  
    info.escrow[props.route.params.index].address = props.route.params.address;
    info.escrow[props.route.params.index].escrowDays = parseInt(props.route.params.days);
    info.escrow[props.route.params.index].escrowStart = true;
    info.escrow[props.route.params.index].startTime = props.route.params.begin;
    if(props.route.params.TCName != "None"){
        escrowtemp[props.route.params.index].transactionCoordinator = props.route.params.TCID;
    }else{
        escrowtemp[props.route.params.index].transactionCoordinator = props.route.params.TCID;
    }
    info.escrow[props.route.params.index].price = props.route.params.price;
    info.escrow[props.route.params.index].commission = props.route.params.commission;
  
   }
    firebase.firestore().collection("escrow").doc(props.id || props.route.params.id).set(info).catch((error)=> console.log(error))
  
    if(props.route.params.TCName != "None"){
    for(var i = 0; i< clients.length; i++){
      if(props.route.params.id == clients[i].id){
         return 0
      } 
    }
   

    
    const user = {
      name:props.route.params.name,
      id:props.route.params.id,
  }
  if(props.route.params.TCID !="None"){ 
  firebase.firestore().collection("users").doc(props.route.params.TCID).get().then((document) => {
      var array = document.data().clients
      array.push(user)
      firebase.firestore().collection("users").doc(props.route.params.TCID).update({clients: array}).catch((error)=> console.log(error))
    })
  
}
    }
      }
    return (
        <Container > 
           
         <ScrollView>
        <PricingCard
          color={"#56ab2f"}
          containerStyle={{borderRadius:10}}
          pricingStyle={{color:"#56ab2f"}}
          title={props.route.params.address}
          price={formattedValue}
          info={[props.route.params.days+' Escrow Days', 'Escrow Starts on '+new Date(props.route.params.begin).toDateString(), props.route.params.commission*100+"% commission ","Transaction Coordinator is " + props.route.params.TCName]}
          button={{ title: ' Begin VistaTracker', icon: 'home' }}
          onButtonPress={() => onEscrowPress()}
        />
      </ScrollView>
        </Container>
    )
}
