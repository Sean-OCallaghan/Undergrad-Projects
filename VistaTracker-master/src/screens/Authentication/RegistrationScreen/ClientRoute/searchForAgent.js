import React, { useState,useEffect } from 'react'
import {Text,TouchableOpacity, View,ScrollView} from 'react-native'
import Container from '../../../../../Container'
import { firebase } from '../../../../firebase/config'
import { ListItem, Avatar } from 'react-native-elements'
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';
export default function SearchForAgent(props) {

    const [agents, setAgents] = useState([]);
  
    const navigateRegistration = (id) => {
        props.route.params.navigation.navigate("Registration",{community:props.route.params.communityID, agent: id,type: "client"})
    }
    useEffect(() => {
        firebase.firestore().collection("communities").doc(props.route.params.communityID).get().then((doc) =>{
            setAgents(doc.data().agents)
        },1,[])
    })
    return (
        <Container > 
              <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
        <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,marginTop:20}}>Please Select your Agent</Text>
        </View>   
             <ScrollView>
        {
    agents.map((l, i) => (
      <ListItem
      Component={TouchableScale}
      key ={l.id}
      onPress={() => navigateRegistration(l.id)}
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
          Agent
        </ListItem.Subtitle>
      </ListItem.Content>
    
      <ListItem.Chevron color="white" /> 
    </ListItem>
    ))
  }
        </ScrollView>

       
        </Container>
    )
}