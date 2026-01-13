import React, { useState,useEffect } from 'react'
import {Text,TouchableOpacity, View} from 'react-native'
import Container from '../../../../Container'
import { firebase } from '../../../firebase/config'
import { ListItem, Avatar } from 'react-native-elements'
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';
export default function ChangeAgents(props) {

    const [agents, setAgents] = useState([]);


    console.log(props.route.params.agent)
    const updateAgent = (agent,id) => {

        firebase.firestore().collection("users").doc(props.route.params.user.id).update({agentID:agent})

/// Add To New Agent
        const user = {
            name:props.route.params.user.name,
            id:props.route.params.user.id,
        }
        firebase.firestore().collection("users").doc(agent).get().then((document) => {
            console.log("Made it")
            var array = document.data().clients
            array.push(user)
            console.log(array)
            firebase.firestore().collection("users").doc(agent).update({clients: array}).catch((error)=> console.log(error))
          })


// Remove From Old Agent
firebase.firestore().collection("users").doc(props.route.params.agent).get().then((document) => {
    for(var i = 0; i < document.data().clients.length; i++){
        if(document.data().clients[i].id == props.route.params.user.id){
            if(i == 0){
                var array = document.data().clients
                array.shift()
                firebase.firestore().collection("users").doc(agent).update({clients: array}).catch((error)=> console.log(error))
            }else{
            var array = document.data().clients
            array.splice(i,1)
            console.log(array)
            firebase.firestore().collection("users").doc(agent).update({clients: array}).catch((error)=> console.log(error))
            }
        }
    }
  })



        props.route.params.navigation.navigate("Profile")
    }
    useEffect(() => {
        firebase.firestore().collection("communities").doc(props.route.params.community).get().then((doc) =>{
            setAgents(doc.data().agents)
        })
    },1,[])
    return (
        <Container > 
              <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
        <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,marginTop:20}}>Please Select your Agent</Text>
        </View>   
             <View>
        {
    agents.map((l, i) => (
        <View>
        {l.id != props.route.params.agent ? 
        <View key={l.id}> 
        <ListItem
        Component={TouchableScale}
        onPress={() => updateAgent(l.id)}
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
      </View>
      :null}
      </View>
    ))
  }
        </View>

       
        </Container>
    )
}