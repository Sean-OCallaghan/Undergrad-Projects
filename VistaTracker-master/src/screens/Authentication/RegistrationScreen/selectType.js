import React from 'react'
import { StyleSheet,Text,TouchableOpacity, View,ScrollView} from 'react-native'
import {Card} from 'react-native-elements';
import styles from './styles';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Container from '../../../../Container'

export default function SelectCommunity({navigation}) {

    const navigate = (type) => {
        if(type == "client"){
            navigation.navigate('SearchForCommunity')
        }
        if(type == "agent"){
            navigation.navigate('AgentRegistration')
        }
        if(type == "broker"){ 
            navigation.navigate("InputCode",{type:type, navigation: navigation})
        }
        if(type == "TC"){ 
            navigation.navigate("TCRegistration")
        }
       
    }
     
    
   
    return (
        <Container> 
            <ScrollView>
        <View style={styles.container}>
                    <View style={{justifyContent:'center',alignItems:'center',marginTop:"5%",marginBottom:"8%"}}> 
         <Text style={{fontSize: 25,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,}}>Which are you?</Text>
        </View>
                <View style={{justifyContent:'center',alignItems:'center',flex: 1,
        flexWrap: 'wrap',
        flexDirection: 'row'}}>
            <TouchableOpacity onPress={() => navigate("client")}>
               <Card containerStyle={style.containerStyle}><Text style={style.subtitle}>Buyer</Text><Icon name={"home-account"} size ={120} color={"#56ab2f"}/></Card>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => navigate("client")}>
               <Card containerStyle={style.containerStyle}><Text style={style.subtitle}>Seller</Text><Icon name={"home-account"} size ={120} color={"#56ab2f"}/></Card>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => navigate("agent")}> 
               <Card containerStyle={style.containerStyle}><Text style={style.subtitle}>Agent</Text><Icon name={"home-edit"} size ={120} color={"#56ab2f"}/></Card>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => navigate("TC")}> 
               <Card containerStyle={style.containerStyle}><Text style={style.subtitle}>TC</Text><Icon name={"home-assistant"} size ={120} color={"#56ab2f"}/></Card>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => navigate("broker")}>
               <Card containerStyle={style.containerStyle}><Text style={style.subtitle}>Broker</Text><Icon name={"home-group"} size ={120} color={"#56ab2f"}/></Card>
               </TouchableOpacity>
               </View>
            
        </View>
        </ScrollView>

       
        </Container>
    )

    
}

const style = StyleSheet.create({
    subtitle:{
        textAlign:"center",
        fontSize: 20,
        fontFamily: "Arial-BoldMT",
        color:"#56ab2f",
        fontWeight: "bold",
        padding:12,
    },
    containerStyle: {
        borderRadius:10,
    }
  });
