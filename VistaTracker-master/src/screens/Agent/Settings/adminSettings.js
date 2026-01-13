import React, { useEffect,useState} from 'react'
import {Text,TouchableOpacity, View,SafeAreaView,Alert,Modal,StyleSheet,TextInput} from 'react-native'
import { firebase } from '../../../firebase/config'
import { ScrollView } from 'react-native-gesture-handler'
import Container from '../../../../Container'
import IconEmail from 'react-native-vector-icons/MaterialCommunityIcons'
import { ListItem, Avatar } from 'react-native-elements'
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../../Authentication/RegistrationScreen/styles'
export default function Permission(props, {navigation}) {
  const [ClientInviteCode, setClientInviteCode] = useState("");
  const [AgentInviteCode, setAgentInviteCode] = useState("");
  const [modalVisibleClient, setModalVisibleClient] = useState(false);
  const [modalVisibleAgent, setModalVisibleAgent] = useState(false);
  const [UpdateClientCode, setUpdateClientCode] = useState('')
  const [UpdateAgentCode, setUpdateAgentCode] = useState('')


const updateAgentCode= (code) => {
  if(code == ""){
    alert("Please Enter a new Code")
    return
  }
  setUpdateAgentCode("")
  firebase.firestore().collection("communities").doc(props.extraData.id).update({agentPasswordCode: code}).catch((error) => console.log(error))
}
const updateClientCode= (code) => {
  if(code == ""){
    alert("Please Enter a new Code")
    return
  }
  setUpdateClientCode("")
  firebase.firestore().collection("communities").doc(props.extraData.id).update({publicAccessCode: code}).catch((error) => console.log(error))

}


   
    const signOut = () => {
        Alert.alert(
            'Are you Sure you want Logout?',
            '',
            [
              {text: 'Do not Logout', onPress: () => console.log('NO Pressed'), style: 'cancel'},
              {text: 'Logout', onPress: () => firebase.auth().signOut().then(() => 
              console.log("User Has Signed out")
          )},
            ]
          );
        }
   
    React.useLayoutEffect(() => {
        props.navigation.setOptions({
          headerRight: () => (
            <TouchableOpacity onPress={()=> signOut()}><Text style={{color:'white',fontSize:18, padding:10}}>Logout</Text></TouchableOpacity>

          ),
        });
      }, [props.navigation]);

      useEffect(() => {  
        firebase.firestore().collection("communities").doc(props.extraData.community || props.extraData.id).onSnapshot(doc => {
         setAgentInviteCode(doc.data().agentPasswordCode)
         setClientInviteCode(doc.data().publicAccessCode)
        })
      },[])
    return (
      <Container>

      <ScrollView> 
      <SafeAreaView>
 <Text style={{color:'#56ab2f',fontWeight:'bold',fontSize:30,marginTop:"5%",marginBottom:"5%"}}>{props.extraData.name}</Text>
 <View style={{marginBottom:'4%'}}>
 <View style={{flexDirection:"row"}}> 
 <IconEmail  name="email" size={20} color={"#56ab2f"}/><Text style={{color:"#222",marginLeft:10}}>{props.extraData.email}</Text>
 </View>
 </View>
 {props.extraData.type == "broker" ? 
 
<View>
 <ListItem
    Component={TouchableScale}
    onPress={() => setModalVisibleClient(true)}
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
      Client Invite Code: 
      </ListItem.Title>
      <ListItem.Subtitle style={{ color: 'white' }}>
        {ClientInviteCode}
      </ListItem.Subtitle>
    </ListItem.Content>
  
    <ListItem.Chevron color="white" /> 
  </ListItem>
  <ListItem
    Component={TouchableScale}
    onPress={() => setModalVisibleAgent(true)}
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
      Agent Invite Code:
      </ListItem.Title>
      <ListItem.Subtitle style={{ color: 'white' }}>
        {AgentInviteCode}
      </ListItem.Subtitle>
    </ListItem.Content>
  
    <ListItem.Chevron color="white" /> 
  </ListItem>
  </View>
  : 
<View>
 <ListItem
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
      Client Invite Code: 
      </ListItem.Title>
      <ListItem.Subtitle style={{ color: 'white' }}>
        {ClientInviteCode}
      </ListItem.Subtitle>
    </ListItem.Content>
  
  </ListItem>
  <ListItem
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
      Agent Invite Code:
      </ListItem.Title>
      <ListItem.Subtitle style={{ color: 'white' }}>
        {AgentInviteCode}
      </ListItem.Subtitle>
    </ListItem.Content>
  
  </ListItem>
  </View>}



  <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisibleClient}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisibleClient(!modalVisibleClient);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
                  <TextInput
                    style={styles.input}
                    placeholder='Edit Client Invite Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setUpdateClientCode(text)}
                    value={UpdateClientCode}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                   <View style={{ flexDirection: "row" }}>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => {setModalVisibleClient(!modalVisibleClient),setUpdateClientCode('')}}
                      >
                        <Text style={styling.textStyle}>Close</Text>
                      </TouchableOpacity>
                      <View style={{ margin: 5 }}></View>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => { setModalVisibleClient(!modalVisibleClient),updateClientCode(UpdateClientCode); }}
                      >
                        <Text style={styling.textStyle}>Submit</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>


              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisibleAgent}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                  setModalVisibleAgent(!modalVisibleAgent);
                }}
              >
                <View style={styling.centeredView}>
                  <View style={styling.modalView}>
                  <TextInput
                    style={styles.input}
                    placeholder='Edit Agent Invite Code'
                    placeholderTextColor="#aaaaaa"
                    onChangeText={(text) => setUpdateAgentCode(text)}
                    value={UpdateAgentCode}
                    underlineColorAndroid="transparent"
                    autoCapitalize="none"
                />
                    <View style={{ flexDirection: "row" }}>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => {setModalVisibleAgent(!modalVisibleAgent),setUpdateAgentCode("")}}
                      >
                        <Text style={styling.textStyle}>Close</Text>
                      </TouchableOpacity>
                      <View style={{ margin: 5 }}></View>
                      <TouchableOpacity
                        style={[styling.button, styling.buttonClose]}
                        onPress={() => { setModalVisibleAgent(!modalVisibleAgent),updateAgentCode(UpdateAgentCode) }}
                      >
                        <Text style={styling.textStyle}>Submit</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>


  </SafeAreaView>
  </ScrollView>
  </Container>
    )
}

const styling = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  button: {
    borderRadius: 20,
    padding: 10,

  },
  buttonOpen: {
    backgroundColor: "#56ab2f",
  },
  buttonClose: {
    backgroundColor: "#56ab2f",
    marginTop: 10
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  },
  input: {
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 10,
    paddingLeft: 16
  },
});