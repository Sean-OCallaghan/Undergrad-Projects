import React, { useEffect,useState } from 'react';
import { firebase } from '../../firebase/config';
import {Text, View,FlatList,StyleSheet,ScrollView,Dimensions,TouchableOpacity,Modal,TextInput,SectionList} from 'react-native';
import {Card} from 'react-native-elements'
import {DataInput} from '../updateEscrow/udpateSteps'
import styles from "../../../masterStyling"
import ModalDropdown from 'react-native-modal-dropdown';
import { Button} from 'react-native-elements';
import IconCheck from 'react-native-vector-icons/Ionicons'



export default function AdminCardUpdate(props) {
    // 0 all
    //1To-Do
    //2 Completed
    //3 Urgent

    const[cards, setCards] = useState([]);
    const[visibleCards, setVisibleCards] = useState([]);

    const[escrow,setEscrow] = useState([]);
    const[sort,setSort] = useState(0);
    
    
  const displayCards = ({item,index}) =>{
      return (
    <View style={styles.item}>
              <Card containerStyle={[ item.urgent ? styling.urgent: item.completed ? styling.completed :styling.pending]}>
              <View style={{flexDirection:"row",marginBottom:15}}>

                <View  style={{flexDirection:"col",flex:1}}>  
              <Text style={styles.NotificationHeader}>{item.title}</Text>
              {item.date != "" ? 
              <Text style={styles.NotificationHeader}>Due {new Date(item.date + 86400000).toDateString()}</Text>
              :null }
              </View>
              {item.urgent ? 
              <IconCheck name={"checkmark-circle"} size={20} color={"red"}/>
              : item.completed ? <IconCheck name={"checkmark-circle"} size={20} color={"#56ab2f"}/>
              : 
              <IconCheck name={"checkmark-circle"} size={20} color={"grey"}/>
            }
              </View> 
              <View style={{marginBottom:5}}> 
              <Text style={styles.title}>{item.description}</Text>
              </View>
              <View style={styling.hairline}/>
              {item.comment != "" ? 
              <Text style={styles.title}>{item.comment}</Text>
                  : null}
              <View style={{flexDirection:"row",justifyContent:"center",marginTop:10}}> 
              <View style={styling.fixToText}>
        <Button
        containerStyle={{
         margin:10
        }}
        buttonStyle={{ backgroundColor: '#56ab2f' }}
          title="Notify People"
          onPress={() => props.navigation.navigate('NotifyPeople',{address: props.address,navigation: props.navigation,escrowIndex:props.index, agentID:props.agent, index:index,step:item.index, type:props.accessCode, cards:cards, escrow:escrow, userID:props.userID, TC:TC, completion:item.completion, urgent:item.urgent, notificationToken:props.notificationToken, community:props.community})}
        />
        <Button
        containerStyle={{margin:10}}
        buttonStyle={{ backgroundColor: '#56ab2f' }}
        title="Update Task"
        onPress={() => props.navigation.navigate('UpdateEscrowStep',{navigation: props.navigation,escrowIndex:props.index, agentID:props.agent, step:item.index, index:index,type:props.accessCode, cards:cards, escrow:escrow, userID:props.userID, TC:TC, completion:item.completion, urgent:item.urgent, notificationToken:props.notificationToken, community:props.community})}
        />
      </View>
             </View>
              </Card>
            </View>
      )
  }
    const[TC,setTC] =useState("")
      useEffect(() => {
        const subscriber =  firebase.firestore().collection("escrow").doc(props.userID).onSnapshot(documentSnapshot => {
          const list =[]
          var card = documentSnapshot.data().escrow[props.index]
          setVisibleCards(documentSnapshot.data().escrow[props.index].cards.sort((x,y) => y.date - x.date).sort((x,y) => y.urgent - x.urgent));
          setCards(documentSnapshot.data().escrow[props.index].cards);
          setEscrow(documentSnapshot.data())
          setTC(documentSnapshot.data().escrow[props.index].transactionCoordinator)
          return documentSnapshot.data().escrow[props.index].cards
      })
      return () => subscriber();
  },[],1)

  const Item = ({ title }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
    return(
   
    <View> 


<FlatList
    initialNumToRender={10} 
    data={visibleCards}
    keyExtractor={item => item.title}
    renderItem={displayCards}
  />      


    
    </View>
      )
}

const styling = StyleSheet.create({
  fixToText: { 
    flexDirection:"row",
    justifyContent: 'space-between',
  },
  pending:{
    borderColor:"grey",
    borderRadius:10,
    borderWidth:3
  },
  completed:{
    borderColor:"#56ab2f",
    borderRadius:10,
    borderWidth:3
  },
  urgent:{
    borderColor:"red",
    borderRadius:10,
    borderWidth:3
  },
  hairline: {
    backgroundColor: '#222',
    height: 1,
    width: '100%',
    marginBottom:10,
  },
  dropdown_2: {
    alignSelf: 'flex-end',
    width: 150,
    marginTop: 32,
    right: 8,
    borderWidth: 0,
    borderRadius: 3,
    backgroundColor: '#56ab2f',
  },
  dropdown_2_text: {
    marginVertical: 10,
    marginHorizontal: 6,
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  dropdown_2_dropdown: {
    width: 150,
    height: 140,
    borderColor: '#56ab2f',
    borderWidth: 2,
    borderRadius: 3,
  },
  dropdown_2_row: {
    flexDirection: 'row',
    height: 40,
    alignItems: 'center',
  },
  dropdown_2_image: {
    marginLeft: 4,
    width: 30,
    height: 30,
  },
  dropdown_2_row_text: {
    marginHorizontal: 4,
    fontSize: 16,
    color: 'navy',
    textAlignVertical: 'center',
  },
  dropdown_2_separator: {
    height: 1,
    backgroundColor: 'cornflowerblue',
  },
  SwitchSelector: {
    marginTop:"7%"
},
input: {
  height: 10,
  borderRadius: 5,
  overflow: 'hidden',
  backgroundColor: 'green',
  marginTop: 50,
  marginBottom: 10,
  marginLeft: 30,
  marginRight: 30,
  paddingLeft: 16
},
buttonGroup:{
    flexDirection:"column",
    margin:20,
},
buttonGrey:{
    backgroundColor:"grey",
},
button:{
    marginRight:5,
    marginTop:5
},
inputTitle:{
    marginRight:10,
    fontSize: 25
},
card:{
    borderRadius:10
},
updateButton:{
    marginLeft:100
},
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
    // alignItems: "center",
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
  }
})



