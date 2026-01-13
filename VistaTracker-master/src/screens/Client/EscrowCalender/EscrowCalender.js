import React from 'react'
import {ScrollView,SafeAreaView,TouchableOpacity} from 'react-native'
import EscrowSteps from "../../../components/DisplayEscrow/displaySteps"
import Container from "../../../../Container"
import Icon from 'react-native-vector-icons/Feather'
export default function Escrow(props) {
    const onIconPress = () => {
        props.navigation.navigate('EscrowInformation', {id: props.extraData.id,index: props.route.params.index});
    }
    React.useLayoutEffect(() => {
      props.navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={() => onIconPress()}><Icon name="list" size={25} color={"white"} style={{padding:10}}/>
          </TouchableOpacity>
        ),
      });
    }, [props.navigation]);
    return (
        <Container> 
    <SafeAreaView>
<EscrowSteps index={props.route.params.index} user={props.route.params.user} check={"false"}/>
    </SafeAreaView>
    </Container>
    )
}


