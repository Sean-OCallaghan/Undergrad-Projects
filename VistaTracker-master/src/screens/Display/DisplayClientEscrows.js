import React, { useEffect, useState} from 'react'
import DisplayEscrowList from '../../components/DisplayEscrow/displayEscrow';
import Container from '../../../Container';
import { ScrollView,Text,TouchableOpacity} from 'react-native';
import styles from '../../../masterStyling'



export default function DisplayClientEscrows(props, { route, navigation }) {
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={()=> props.navigation.navigate('EscrowForm',{name:props.route.params.name, id:props.route.params.userID, newEscrow: true, community:props.route.params.community})}><Text style={{color:'white',fontSize:18, padding:10}}>Add Escrow</Text></TouchableOpacity>

      ),
    });
  }, [props.navigation]);
  return (
    <Container>
      
      <DisplayEscrowList  archive={props.route.params.archive} notificationToken={props.route.params.notificationToken} userID={props.route.params.userID} name={props.route.params.name} navigation={props.navigation} community={props.route.params.community} agent={props.route.params.agent}/>
      
    </Container>
  )
}

