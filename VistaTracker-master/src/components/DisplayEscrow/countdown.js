import React, { useEffect, useState,useRef } from 'react'
import { Text, View } from 'react-native'
import { firebase } from '../../firebase/config'
import styles from '../../../masterStyling';

export default function Countdown(props, { route, navigation }) {

    const [timerDays, setTimerDays] = useState(null);
    const [escrowDays, setEscrow] = useState(1);
    const [userDays, setUserDays] = useState(null);
    const [complete, setComplete] = useState(false);
    const [check, setCheck] = useState(false);

    const [time, setTime] = useState(0)
    let interval = useRef();

    const startTimer = (start,end) => {
        const countdownDate = start + (end * 86400000);
            const now = new Date().getTime();
            const distance = countdownDate - now;
            
            const days = end - Math.floor(distance / (1000 * 60 * 60 * 24));
            const userDays = end - (end - Math.floor(distance / (1000 * 60 * 60 * 24)));
                setTimerDays(days);
                setUserDays(userDays);
            
    }

    useEffect(() => {
        var subscriber;
        subscriber = firebase.firestore().collection("escrow").doc(props.id).onSnapshot(documentSnapshot => {
            setCheck(documentSnapshot.data().escrow[props.index].escrowStart)
            setTime(documentSnapshot.data().escrow[props.index].startTime);
            setEscrow(documentSnapshot.data().escrow[props.index].escrowDays);
            startTimer(documentSnapshot.data().escrow[props.index].startTime,documentSnapshot.data().escrow[props.index].escrowDays);
        })
        
       
        
       
        return () => {
            clearInterval(interval.current);
            subscriber();
        }
    },[],1)
    if (props.progress == true || userDays != null) {
        return (
            <View style={{}}>
                <View style={{ flexDirection: 'row' }}>
                    { !check ? <Text style={styles.timeDescriptionProgress}>Tracker Begins Soon!</Text> : timerDays < 0 ? <Text style={styles.timeDescriptionProgress}>Escrow Day: (1/{escrowDays})</Text> :  <Text style={styles.timeDescriptionProgress}>Escrow Day: ({timerDays + 1}/{escrowDays})</Text>}
                </View>
            
            </View>
        )

    } else {
        return (


            <View> 
                    {/* {userDays > 0 ? 
                    <View style={{ justifyContent: "middle", alignItems: "center" }}>
                    <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.timeDescription}>Days Left:</Text>
                    <Text style={styles.time}>{userDays}</Text>
                    </View>
                    </View>
                    : userDays == 0 ? 
                    <View style={{ justifyContent: "middle", alignItems: "center" }}>
                    <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.timeDescription}>Escrow Ended</Text>
                    </View>
                    </View> */}
                    
                    
    {/* : null} */}
      </View>         
           
        )
    }
}
