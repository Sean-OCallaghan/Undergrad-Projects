import React, {useEffect,useState } from 'react';
import { firebase } from '../../firebase/config';
import {View,TouchableOpacity,StyleSheet,FlatList} from 'react-native';
import {Card, Text} from 'react-native-elements'
import styles from '../../../masterStyling';
import Icon from 'react-native-vector-icons/Feather'
import * as Linking from 'expo-linking';
import ModalDropdown from 'react-native-modal-dropdown';
import IconCheck from 'react-native-vector-icons/Ionicons'
import { Button} from 'react-native-elements';


export default function EscrowSteps(props) {
    const[cards, setCards] = useState([]);
    const[number, setNumber] = useState(null)
const messageAgent = (title) =>{

  firebase.firestore().collection("users").doc(props.user.agentID).get().then((doc) =>{
    Linking.openURL(`sms:+1${doc.data().phone}&body=Urgent: ${title}
I am currently trying to complete...`);
  })
  
}

const[sort,setSort] = useState(0);

const displayCards = ({item,index}) =>{
  if(item.show){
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
                  {item.urgent ? 
      <View style={{flexDirection:"row",justifyContent:"center"}}> 
      <Button
        containerStyle={{
         margin:10
        }}
        buttonStyle={{ backgroundColor: 'red' }}
          title="Message Agent"
          onPress={() => messageAgent(item.title)}
        />
     </View>
     : null }
      </Card>
    </View>
    )
  }
  
}
      useEffect(() => {
      
        const subscriber = firebase.firestore().collection("escrow").doc(props.user.id).onSnapshot(documentSnapshot => {
          let list =[];
          for(let i =0; i < documentSnapshot.data().escrow[props.index].cards.length; i++){
              list.push({
                  title: documentSnapshot.data().escrow[props.index].cards[i].title,
                  description: documentSnapshot.data().escrow[props.index].cards[i].description,
                  date: documentSnapshot.data().escrow[props.index].cards[i].date,
                  completed: documentSnapshot.data().escrow[props.index].cards[i].completed,
                  urgent: documentSnapshot.data().escrow[props.index].cards[i].urgent,
                  show: documentSnapshot.data().escrow[props.index].cards[i].show,
                  comment: documentSnapshot.data().escrow[props.index].cards[i].comment,

              })
            }
           
         setCards(list.sort((x,y) => y.date - x.date).sort((x,y) => y.urgent - x.urgent))
      })
      return () => subscriber();
  },[],1)


 
    return (
      <View>
  

<FlatList
    data={cards}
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
          
        })
        
        
        
        
