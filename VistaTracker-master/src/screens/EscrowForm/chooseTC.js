import React, { useState,useEffect } from 'react'
import {ScrollView, Text,TouchableOpacity, View} from 'react-native'
import Container from '../../../Container'
import { firebase } from '../../firebase/config'
import { ListItem, Avatar } from 'react-native-elements'
import styles from '../Authentication/RegistrationScreen/styles';
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';

export default function ChooseTC(props) {

    const [agents, setAgents] = useState([]);
    const navigateReview = (name, id) => {
        props.navigation.navigate("SubmitEscrow",{name:props.route.params.name,index: props.route.params.index,newEscrow: props.route.params.newEscrow,id: props.route.params.id,TCName: name,TCID:id, address: props.route.params.address, commission: props.route.params.commission, price: props.route.params.price,begin:props.route.params.begin, days:props.route.params.days})
    }
    
    const getTC = () => {
        firebase.firestore().collection("communities").doc(props.extraData.community || props.extraData.id).get().then((doc) =>{
            setAgents(doc.data().TC)
        })
    }
    useEffect(() => {
       getTC();
    },[],1)
    return (
        <Container > 
            
              <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
        <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,marginTop:20}}>Select your TC</Text>
        </View>   
        <ScrollView>
             <View>
        {
    agents.map((l, i) => (
      <View key={l.id}> 
    <ListItem
    Component={TouchableScale}
    onPress={() => navigateReview(l.name,l.id)}
    containerStyle={{borderRadius:10,margin:10}}
    friction={90} //
    tension={100} // These props are passed to the parent component (here TouchableScale)
    activeScale={0.95} //
    linearGradientProps={{
      colors: ['#56ab2f', '#56ab2f'],
      start: { x: 1, y: 0 },
      end: { x: 0.2, y: 0 },
    }}
    ViewComponent={LinearGradient} // Only if no expo
  > 
    <ListItem.Content>
      <ListItem.Title style={{ color: 'white', fontWeight: 'bold' }}>
      {l.name}
      </ListItem.Title>
      <ListItem.Subtitle style={{ color: 'white' }}>
        Transaction Coordinator
      </ListItem.Subtitle>
    </ListItem.Content>
  
    <ListItem.Chevron color="white" /> 
  </ListItem>
  </View>
    ))
  }


        </View>

        </ScrollView>
        <View style={{
    flex: 1,
  justifyContent: 'flex-end',
  marginBottom: 36}}>
<TouchableOpacity
                    style={{
                    backgroundColor: '#56ab2f',
                    marginLeft: 30,
                    marginRight: 30,
                    marginTop: 20,
                    height: 48,
                    borderRadius: 5,
                    alignItems: "center",
                    justifyContent: 'center', }}
                    onPress={() => navigateReview("None","None")}>
                    <Text style={{color: 'white',fontSize: 16,fontWeight: "bold"}}>None</Text>
                </TouchableOpacity>
 </View>
        </Container>
    )
}