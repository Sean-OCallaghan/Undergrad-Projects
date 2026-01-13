import React, { useEffect,useState} from 'react';
import { firebase } from '../../../firebase/config';
import { StyleSheet, Text, View,TouchableOpacity} from 'react-native';
import {Card} from 'react-native-elements';
import Countdown from '../../../components/DisplayEscrow/countdown'
import styles from '../../../../masterStyling';
import Progress from '../../../components/DisplayEscrow/progressBar'
import { FlatGrid } from 'react-native-super-grid';




export default function DisplayEscrowUser(props) {

    const[escrow, setEscrow] = useState(null);
    const[show, setShow] = useState(false);
    const navigateCalender = (index) => {
   
    props.navigation.navigate('Calender', {index: index,userID: props.extraData.id,token: props.extraData.notificationToken,type: props.extraData.accessCode, check: "false"})
  
}
    

      useEffect(() => {
        var subscriber;
              subscriber = firebase.firestore().collection('escrow').doc(props.extraData.id).onSnapshot(documentSnapshot => {
                  setEscrow(documentSnapshot.data().escrow)
                    })
  setShow(true)                
  return () => subscriber();

  },[],1)



return(
  <View> 
    <View style={{marginBottom:8,marginTop:15,marginLeft:10}}>
    <Text style={styles.MainHeader}>Choose an Escrow</Text>
    </View>
   <FlatGrid
      itemDimension={130}
      data={escrow}
      style={styling.gridView}
      spacing={9}
      automaticallyAdjustContentInsets={true}
      renderItem={({ item,index }) => (
        <TouchableOpacity onPress={() =>  navigateCalender(index)}>
          <Card containerStyle={{borderRadius: 15,margin:0,borderColor:"#56ab2f",borderWidth:3}} >
            {item.address == "" ? 
                      <View style={{justifyContent:"center",alignItems:"center",marginTop:"5%"}}><Text style={styles.timeDescriptionProgress}>Tracker has not Begun</Text></View>
            :  <View style={{justifyContent:"center",alignItems:"center",marginTop:"5%"}}><Text style={styles.timeDescriptionProgress}>{item.address}</Text></View>
}
          <View style={{justifyContent:"center",alignItems:"center",marginTop:"5%"}}><Text style={styles.timeDescriptionProgress}>{item.address}</Text></View>

        <Progress userID={props.extraData.id} AdminHome={true} name={props.name} index={index}/>
        {item.escrowStart == true ? 
           <View style={{justifyContent:"center",alignItems:"center",marginTop:"5%"}}><Countdown  progress={true} id={props.extraData.id} index={index}/></View> : <View style={{justifyContent:"center",alignItems:"center",marginTop:"5%"}}><Text style={styles.timeDescriptionProgress}>Begin Escrow</Text></View>}
        </Card>
        </TouchableOpacity>
      )}
    />  
   
     </View>
)}



const styling = StyleSheet.create({
  gridView: {
    marginTop: 5,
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