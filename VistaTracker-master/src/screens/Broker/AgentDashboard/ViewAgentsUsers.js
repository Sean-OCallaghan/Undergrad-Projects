import React from 'react'
import { TouchableOpacity,View,Text } from 'react-native'
import DisplayUsers from "../../../components/DisplayUsers/displayUsers"
import { ScrollView } from 'react-native-gesture-handler';
import Container from '../../../../Container';
import Icon from 'react-native-vector-icons/Feather'
import styles from '../../../../masterStyling'
export default function ViewAgentsUsers(props) {

  const onSettingsPress = () => {
    props.navigation.navigate('Settings');
  }
  const firstName = props.route.params.name.split(' ').slice(0, -1).join(' ').concat("'s");
  React.useLayoutEffect(() => {
    props.navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => onSettingsPress()}><Icon name="user" size={25} color={"white"} style={{padding:10}}/>
        </TouchableOpacity>
      ),
    });
  }, [props.navigation]);
    return (
        <Container> 
           <View style={{justifyContent:"left",alignItems:'left',marginTop:"5%"}}>
         <View style={{flexDirection:"row"}}> 
         {firstName =="'s" ? 
          <Text style={styles.MainHeader}>{props.route.params.name}'s Clients</Text>
          : <Text style={styles.MainHeader}>{firstName} Clients</Text>}
            </View>
          <View style={styles.hairline} /> 
          </View>
        <DisplayUsers id={props.route.params.id} type={"agent"} navigation={props.navigation} user={props.extraData.id}/>
  </Container>
    )
}