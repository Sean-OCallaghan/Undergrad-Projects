
import React, { useEffect,useState} from 'react';
import { firebase } from '../../firebase/config';
import { StyleSheet, Text, View,TouchableOpacity,Alert,ScrollView,FlatList,Dimensions} from 'react-native';
import styles from '../../../masterStyling';
import { ListItem, Avatar } from 'react-native-elements';
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';

export default function DisplayUsers(props) {
    const[cards, setUsers] = useState([]);

    const deleteUser = (id,index) => {
      var array = [...cards];
      if(index !== -1){
     array.splice(index)
      setUsers(array);
      console.log('User deleted!'); 
    }

      firebase.
       firestore()
      .collection('users')
      .doc(id)
      .update({
          accessCode: "",
      })
      .then(() => {
      console.log("User Deleted")
      });
  }
  const screen_length = Math.max(
    Dimensions.get('window').height,
    Dimensions.get('window').width
  );
  const screen_width = Math.min(
    Dimensions.get('window').height,
    Dimensions.get('window').width
  );
  const length_factor = screen_length / 844;
  const width_factor = screen_width / 390;  

    const button = (id) => {
      Alert.alert(
        'Are you Sure you want to delete this user?',
        '',
        [
          {text: 'Do not delete my client', onPress: () => console.log('NO Pressed'), style: 'cancel'},
          {text: 'Yes Delete this client', onPress: () => deleteUser(id)},
        ]
      );
    }
    
      useEffect(() => {
                      
                        const subscriber = firebase.firestore().collection('users').doc(props.id).onSnapshot((documentSnapshot) => { 
                          setUsers([])
                         for(var i = 0; i < documentSnapshot.data().clients.length; i++){  
                          firebase.firestore().collection("users").doc(documentSnapshot.data().clients[i].id).get().then((document) => { 
                            var array = {};
                             setUsers(oldUsers => [...oldUsers, {
                                   name: document.data().name,
                                   email: document.data().email,
                                   id: document.data().id,
                                   notify: document.data().notificationToken,
                                   community: document.data().community,
                                   agentID: document.data().agentID
                                  }]);
                             
                              })  
                         } 
                         
                             })  

return () => subscriber();

  },[],1)



if(cards.length != 0){
  return(

    <FlatList
    data={cards}
    renderItem={({item,index}) => (
     
<ListItem
  Component={TouchableScale}
  onPress={() => props.navigation.navigate('DisplayClientEscrows',{notificationToken:item.notify, userID:item.id, name:item.name, navigation: item.navigation, community:item.community, agent:item.agentID})}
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
      {item.name}
    </ListItem.Title>
    <ListItem.Subtitle style={{ color: 'white' }}>
      Client
    </ListItem.Subtitle>
  </ListItem.Content>

  <ListItem.Chevron color="white" /> 
</ListItem>

    )}
  />
    )
            }else{
              return(
                <View style={{justifyContent:'center',alignItems:"center", marginTop:"3%"}}> 
                <Text style={styles.SubHeaderEscrow}>You currently have no clients yet, please wait for a client to connect with you</Text>
                </View>
              )
            }
            }

  


            const styling = StyleSheet.create({
              viewEscrows:{
                flex:1,
                justifyContent:"flex-end",
              },
              insideSquare:{
                margin:10,
                alignItems:"center",
                justifyContent:"center"
              },
              square: {
                flexGrow: 0,
                flexShrink: 1,
                flexBasis: '50%',
                backgroundColor: 'white',
                borderColor: '#56ab2f',
                borderWidth: 3,
                borderRadius: 10,
                margin:5,
                padding:"5%",
              },
              row: {
                flex: 1,
                justifyContent: 'space-around',
              },
            });
