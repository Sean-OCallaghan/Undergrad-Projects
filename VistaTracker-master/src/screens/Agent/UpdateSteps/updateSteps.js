import React, { useEffect, useState} from 'react'
import {StyleSheet,TouchableOpacity, View,Text} from 'react-native'
import { firebase } from '../../../firebase/config'
import AdminCardUpdate from "../../../components/updateEscrow/adminSteps"
import IconFeather from 'react-native-vector-icons/Feather'
import Container from '../../../../Container'



export default function UpdateCards(props, {route, navigation}) {
    const [value, setAddress] = React.useState(props.route.params.address);
    const [escrow, setEscrow] = useState(false)
    const [escrowForm, setEscrowForm] = useState(false)
    const [check,setCheck] = useState(false)
    const [escrowDays, setEscrowDays] = useState("")
    const [time, setTime] = useState("")
    useEffect(() => {
      const subscriber = firebase.firestore().collection("escrow").doc(props.route.params.userID).onSnapshot(documentSnapshot => {
        setEscrow(documentSnapshot.data().escrow[0].escrowStart)
        setTime(documentSnapshot.data().escrow[0].startTime);
        setEscrowDays(documentSnapshot.data().escrow[0].escrowDays);
        
     })
     setCheck(true);
     return () => subscriber();
    },[],1)
    console.log(props.route.params.archive)
   const onIconPress = () => {
    props.navigation.navigate('EscrowInformation', {archive:props.route.params.archive,id: props.route.params.userID,index: props.route.params.index});
}
React.useLayoutEffect(() => {
  props.navigation.setOptions({
    headerRight: () => (
      <TouchableOpacity onPress={() => onIconPress()}><IconFeather name="list" size={25} color={"white"} style={{padding:10}}/>
      </TouchableOpacity>
    ),
  });
}, [props.navigation]);
    return (
     
        <Container> 
   
{check ? 
<View> 
    {escrow == true && escrowForm == false ?  
    <View> 
    <AdminCardUpdate address={props.route.params.address} navigation={props.navigation} userID={props.route.params.userID} type={props.extraData.type} notificationToken={props.route.params.notificationToken} agent={props.route.params.agent} index={props.route.params.index} community={props.route.params.community}/>
    </View> : null}
</View>
    : null }
  
   </Container> 
    )
}

const style = StyleSheet.create({
  subtitle:{
      textAlign:"center",
      fontSize: 20,
      fontFamily: "Arial-BoldMT",
      color:"#56ab2f",
      fontWeight: "bold",
      padding:12,
  },
  containerStyle: {
      borderRadius:10,
  }
});
