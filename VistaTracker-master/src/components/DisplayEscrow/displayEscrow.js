import React, { useEffect,useState} from 'react';
import { firebase } from '../../firebase/config';
import { StyleSheet, Text, View,TouchableOpacity,Alert} from 'react-native';
import {Card} from 'react-native-elements';
import Icon from 'react-native-vector-icons/Feather';
import Countdown from '../DisplayEscrow/countdown';
import Progress from '../DisplayEscrow/progressBar';
import { FlatGrid } from 'react-native-super-grid';
import IconHouse from 'react-native-vector-icons/FontAwesome5';



export default function DisplayEscrowList(props){
    const[escrow, setEscrow] = useState(null);
    const[show, setShow] = useState(false);
  const updateClient = (check,index,address,item) => {
    if(check){
    props.navigation.navigate('UpdateCards', {archive: props.archive,address:address,userID: props.userID,index: index, notificationToken:props.notificationToken,community:props.community, agent:props.agent})
  }else{
    props.navigation.navigate('EscrowForm',{name: props.name,id: props.userID, newEscrow: false,index: index,community:props.community})
  }
}
const deleteUser = (id,index) => {
  var array = [...escrow];
  if(index == 0){
    array.shift();
  }else{
  array.splice(index,1);
  }
  setEscrow(array);
console.log('Escrow deleted!'); 
  firebase.
   firestore()
  .collection('escrow')
  .doc(id)
  .update({
      escrow: array,
  })
  .then(() => {
  console.log("Escrow Deleted")
  });
}
const button = (id,index) => {
  Alert.alert(
    'Are you Sure you want to delete this Escrow?',
    '',
    [
      {text: 'Do not delete Escrow', onPress: () => console.log('NO Pressed'), style: 'cancel'},
      {text: 'Yes Delete Escrow', onPress: () => deleteUser(id,index)},
    ]
  );
}

      useEffect(() => {
        var subscriber;
              subscriber = firebase.firestore().collection('escrow').doc(props.userID).onSnapshot(documentSnapshot => {
                  setEscrow(documentSnapshot.data().escrow)
                    })
   setShow(true)                
  return () => subscriber();

  },[],1)

if(escrow != null) {  
return(
  <View style={{flex:1}}>
<FlatGrid
   itemDimension={200}
   data={escrow}
   style={styling.gridView}
   spacing={10}
   automaticallyAdjustContentInsets={true}
   renderItem={({ item,index }) => (
       <TouchableOpacity onPress={() =>  updateClient(item.escrowStart,index,item.address, item)}>
     <Card containerStyle={{borderRadius: 15,margin:0,borderColor:"#56ab2f",borderWidth:3}} key={index}> 
     {item.address =="" ?
     <Text style={styling.SubHeader}>Tracker Has not Started</Text>
   :
   <View style={{flexDirection:"row"}}>
   <Text style={styling.SubHeader}>{item.address}</Text>
    <TouchableOpacity onPress={() => button(props.userID,index)}> 
            <Icon  name="trash" size={22} color={"red"} /> 
            </TouchableOpacity>  
            </View>
   
   
   }
     <View style={styling.hairline}></View>
     <View style={{flexDirection:"col",marginTop:20}}> 
     <Countdown  progress={true} id={props.userID} index={index}/> 
    <Progress userID={props.userID} AdminHome={false} name={props.userID} index={index} UserHomePage={true}/>
     </View>
     </Card> 
     </TouchableOpacity>
     
   )}
 />
 {escrow.length == 0 ?  <Text style={styling.SubHeader}>No Escrows in Progress</Text> : null}
 </View>
      
)}else{
  return null
}

}


const styling = StyleSheet.create({
  SubHeader:{
    fontSize: 20,
    fontFamily: "Arial",
    fontWeight: "bold",
    color:"#56ab2f",
    marginBottom:'5%',
    flex:1
},
  gridView: {
    marginTop: 10,
  },
  hairline: {
    backgroundColor: '#222',
    height: 1,
    width: '100%',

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
});