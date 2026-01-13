import React, { useEffect,useState} from 'react';
import { firebase } from '../../firebase/config';
import { StyleSheet, Text, View,Button,TouchableOpacity,FlatList,Dimensions,ScrollView} from 'react-native';
import { ListItem, Avatar } from 'react-native-elements'
import TouchableScale from 'react-native-touchable-scale'; // https://github.com/kohver/react-native-touchable-scale
import { LinearGradient } from 'expo-linear-gradient';

export default function DisplayAgents(props, {route, navigation}) {
    
    const[agents, setAgents] = useState([]);
   
    const navigateUsers = (id,name) =>{
        props.navigation.navigate('ViewAgentsUsers',{id: id,name});

    }
      useEffect(() => {
              var subscriber = firebase.firestore().collection('communities').doc(props.user.id).onSnapshot(snapshot => {
                  setAgents(snapshot.data().agents.filter(item => item.id != props.user.id))
                    }) 
  return () => subscriber();

  },[],1)

  
  
  return(
    <ScrollView>
        {
    agents.map((l, i) => (
<View key={l.id}>  
      <ListItem
  Component={TouchableScale}
  onPress={() => navigateUsers(l.id,l.name)}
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

    ))
  }
        </ScrollView>
   
   )
}
            

  


const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    marginTop: 0,
  },
  item: {
    backgroundColor: '#ffff',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    margin: 2,
    borderRadius:15,
    borderColor:"#56ab2f",
    borderWidth:2,
    height: Dimensions.get('window').width / 3, // approximate a square
  },
  itemInvisible: {
    backgroundColor: 'transparent',
  },
  itemText: {
    color: '#56ab2f',
    fontSize:18,
    fontWeight:'bold'
  },
  gridView: {
    marginTop: 10,
    flex: 1,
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