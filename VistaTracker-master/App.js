import 'react-native-gesture-handler';
import React, { useEffect, useState,useRef } from 'react'
import { firebase } from './src/firebase/config'
import { NavigationContainer, StackActions } from '@react-navigation/native'
import { createStackNavigator, HeaderBackButton } from '@react-navigation/stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {LoginScreen, Escrow, RegistrationScreen,HomeScreen,UpdateCards,Permission,SettingsScreen,ForgotPassword,AdminHomePage,EscrowInformation,EscrowForm,DisplayEscrowUser,BrokerDashboard,ViewAgentsUsers,NotificationCenter,BrokerAnalytics,CommunityRegistration,SelectType,SearchForCommunity,SearchForAgent,AgentRegistration,TCRegistration,SearchAddress,SubmitEscrow,ChooseTC,DisplayClientEscrows,DisplayClients,UpdateEscrowStep,NotifyPeople,ChangeAgent,InputCode,Payment} from './src/screens'
import LoadingScreen from './src/components/UI/loadingscreen'
import Icon from 'react-native-vector-icons/Ionicons'
import IconBroker from 'react-native-vector-icons/MaterialCommunityIcons'

import {decode, encode} from 'base-64'
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
if (!global.btoa) {  global.btoa = encode }
if (!global.atob) { global.atob = decode }

const Tab = createBottomTabNavigator();
const adminTab =createBottomTabNavigator();
const AdminStack = createStackNavigator();
const Stack = createStackNavigator();
const BrokerStack = createStackNavigator();
const brokerTab =createBottomTabNavigator();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});


export default function App({navigation}) {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [admin, setAdmin] = useState(null)
  const [broker, setBroker] = useState(null)

  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForPushNotificationsAsync().then(token => setExpoPushToken(token));
    // This listener is fired whenever a notification is received while the app is foregrounded
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      setNotification(notification);
    });

    // This listener is fired whenever a user taps on or interacts with a notification (works when app is foregrounded, backgrounded, or killed)
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log(response);
    });

    const usersRef = firebase.firestore().collection('users');
    firebase.auth().onAuthStateChanged(user => {
      if (user) {
        usersRef
          .doc(user.uid)
          .get()
          .then((document) => {
            const userData = document.data()
              if( userData.type == "agent" || userData.type == "TC"){
              setAdmin(userData)
              setLoading(false)
            }
            if(userData.type == "broker"){
              setBroker(userData)
              setLoading(false)
            }
            else{
                setUser(userData)
                setLoading(false)
              
            }
          })
          .catch((error) => {
            setLoading(false)
          });
      } else {
          setBroker(null)
          setAdmin(null)
          setUser(null)
          setLoading(false)
      }
    });
    // return () => {
    //   Notifications.removeNotificationSubscription(notificationListener.current);
    //   Notifications.removeNotificationSubscription(responseListener.current);
    // }
    
  }, []);
  if (loading) {
    return (
      <LoadingScreen/>
    )
  }
 const AuthNavigator = () => (
    <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="Registration" component={RegistrationScreen} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="CommunityRegistration" component={CommunityRegistration} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="SelectType" component={SelectType} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="SearchForCommunity" component={SearchForCommunity} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="SearchForAgent" component={SearchForAgent} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="AgentRegistration" component={AgentRegistration} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="TCRegistration" component={TCRegistration} options={{title: '', headerTransparent: true,}}/>
            <Stack.Screen name="InputCode" component={InputCode} options={{title: 'Broker Registration', headerTransparent: true,}}/>

        </Stack.Navigator>
  )
const UserHome = () => (
<Stack.Navigator>
    <Stack.Screen name = "Dashboard" options={({ navigation, route }) => ({
          headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          }
        })}>
    {props => <HomeScreen {...props} extraData={user} notificationToken={expoPushToken}/>
             }
    </Stack.Screen>
    <Stack.Screen name = "Profile" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <SettingsScreen {...props} extraData={user} />
               }
      </Stack.Screen>
      <Stack.Screen name = "ChangeAgent" options={{title:'Change Agent',headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <ChangeAgent {...props} extraData={user} />
               }
      </Stack.Screen>
      <Stack.Screen name = "EscrowInformation" options={{title:'Escrow Information',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <EscrowInformation {...props} extraData={user}  />
               }
      </Stack.Screen>
      <Stack.Screen name = "Escrow Calender" options={{title:'Escrow Calender',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
    {props => <DisplayEscrowUser {...props} extraData={user} />
             }
    </Stack.Screen>
    <Stack.Screen name = "Calender" options={{title:'Escrow Calender',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white',
        
        }}
          
          >
    {props => <Escrow {...props} extraData={user} />
             }
    </Stack.Screen>
    <AdminStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={user}/>
                 }
        </AdminStack.Screen>
 </Stack.Navigator>

)
  const UserHomeNavigator = () => (
    <Tab.Navigator 
    tabBarOptions={{
      activeTintColor: 'white',
      inactiveTintColor: 'white',
      activeBackgroundColor: '#56ab2f',
      inactiveBackgroundColor: '#56ab2f',
          style: {
                borderTopWidth: 0,
                backgroundColor: '#333',
                paddingBottom: 3
          }
   }}
    >
    <Tab.Screen name="Home" component={UserHome} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <Icon name="home" size={25} color={color}/>
    )}}/>
  </Tab.Navigator>
  )
  
  const AdminHome = () => (
    <AdminStack.Navigator >
      <AdminStack.Screen name = "Dashboard" options={{title: 'Dashboard', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          }}}>
      {props => <AdminHomePage {...props} extraData={admin} notificationToken={expoPushToken}/>
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "Settings" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <Permission {...props} extraData={admin}/>
                 }
        </AdminStack.Screen>
        <AdminStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={admin}/>
                 }
        </AdminStack.Screen>
        
    </AdminStack.Navigator>
    
  )
  const AgentClientViewer = () => (
    <AdminStack.Navigator >
      <AdminStack.Screen name = "Clients" options={{title: 'Clients', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          }}}>
      {props => <DisplayClients {...props} extraData={admin} notificationToken={expoPushToken}/>
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "Settings" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <Permission {...props} extraData={admin}/>
                 }
        </AdminStack.Screen>
        <AdminStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={admin}/>
                 }
        </AdminStack.Screen>
        <AdminStack.Screen name = "EscrowInformation" options={{title:'Escrow Information',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <EscrowInformation {...props} extraData={admin}  />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "DisplayClientEscrows" options={{title:"Escrow's",headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <DisplayClientEscrows{...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "UpdateCards" options={{title:'Update Client',headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateCards {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "UpdateEscrowStep" options={{title:'Update Step',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateEscrowStep {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "NotifyPeople" options={{title:'Notify People',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <NotifyPeople {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "EscrowForm" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <EscrowForm {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "SearchAddress" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <SearchAddress {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "ChooseTC" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <ChooseTC {...props} extraData={admin} />
               }
      </AdminStack.Screen>
      <AdminStack.Screen name = "SubmitEscrow" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <SubmitEscrow {...props} extraData={admin} />
               }
      </AdminStack.Screen>
    </AdminStack.Navigator>
    
  )
 const AdminNavigator = () => (
    <adminTab.Navigator 
    tabBarOptions={{
      activeTintColor: 'white',
      inactiveTintColor: 'white',
      activeBackgroundColor: '#56ab2f',
      inactiveBackgroundColor: '#56ab2f',
          style: {
                borderTopWidth: 0,
                backgroundColor: '#333',
                paddingBottom: 3
          }
   }}>
  
    <adminTab.Screen name="Home" component={AdminHome} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <Icon name="home" size={25} color={color}/>
    )}}/>
    <adminTab.Screen name="ViewClients" component={AgentClientViewer} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <Icon name="person" size={25} color={color}/>
    )}}/>
  
  </adminTab.Navigator>
  
  )
  const BrokerClients = () => (
    <BrokerStack.Navigator >
      <BrokerStack.Screen name = "Clients" options={{title: 'Clients', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          }}}>
      {props => <DisplayClients {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "Settings" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <Permission {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
        <BrokerStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
        <BrokerStack.Screen name = "EscrowInformation" options={{title:'Escrow Information',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <EscrowInformation {...props} extraData={broker}  />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "DisplayClientEscrows" options={{title:"Escrow's",headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <DisplayClientEscrows{...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "UpdateCards" options={{title:'Update Client',headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateCards {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "UpdateEscrowStep" options={{title:'Update Step',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateEscrowStep {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "NotifyPeople" options={{title:'Notify People',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <NotifyPeople {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "EscrowForm" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <EscrowForm {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "SearchAddress" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <SearchAddress {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "ChooseTC" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <ChooseTC {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "SubmitEscrow" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          }}}>
      {props => <SubmitEscrow {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
    </BrokerStack.Navigator>
    
  )
  const BrokerNavigator = () => (
    <brokerTab.Navigator 
    tabBarOptions={{
      activeTintColor: 'white',
      inactiveTintColor: 'white',
      activeBackgroundColor: '#56ab2f',
      inactiveBackgroundColor: '#56ab2f',
          style: {
                borderTopWidth: 0,
                backgroundColor: '#333',
                paddingBottom: 3
          }
   }}>
     
     
    <brokerTab.Screen name="Home" component={BrokerAnalyticsNav} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <Icon name="home" size={25} color={color}/>
    )}}/>
    <brokerTab.Screen name="AdminManager" component={BrokerHome} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <Icon name="list" size={25} color={color}/>
    )}}/>
    <brokerTab.Screen name="ClientManager" component={BrokerClients} options={{title:'', color:"white",tabBarIcon: ({color})=> (
      <IconBroker name="account-edit" size={25} color={color}/>
    )}}/>
  </brokerTab.Navigator>
  
  )
const BrokerAnalyticsNav = () => (
  <BrokerStack.Navigator >
   <BrokerStack.Screen name = "Dashboard" options={{title: 'Dashboard', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          }}}>
      {props => <BrokerAnalytics {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "Settings" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <Permission {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
        <BrokerStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
  </BrokerStack.Navigator>
)
  const BrokerHome = () => (
    <BrokerStack.Navigator >
      <BrokerStack.Screen name = "Dashboard" options={{title: 'Agent Roster', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTintColor: 'white'}}>
      {props => <BrokerDashboard {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "ViewAgentsUsers" options={{title: "Client Roster", headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTintColor: 'white'}}>
      {props => <ViewAgentsUsers {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "DisplayClientEscrows" options={{title: "Escrow's", headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTintColor: 'white'}}>
      {props => <DisplayClientEscrows {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "Settings" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <Permission {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
        <BrokerStack.Screen name = "EscrowInformation" options={{title:'Escrow Information',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <EscrowInformation {...props} extraData={broker}  />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "DisplayEscrows" options={{title:'Choose Escrow',headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <DisplayEscrows{...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "ViewClients" options={{title:'Update Clients',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <brokerManager {...props} extraData={broker}  />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "UpdateCards" options={{title:'Update Client',headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateCards {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "UpdateEscrowStep" options={{title:'Update Step',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <UpdateEscrowStep {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "NotifyPeople" options={{title:'Notify People',headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
      {props => <NotifyPeople {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "EscrowForm" options={{title: 'Escrow Form', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTintColor: 'white'}}>
      {props => <EscrowForm {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "SearchAddress" options={{title: 'Address', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTintColor: 'white'}}>
      {props => <SearchAddress {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "ChooseTC" options={{title: 'Transaction Coordinator', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTintColor: 'white'}}>
      {props => <ChooseTC {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "SubmitEscrow" options={{title: 'Review', headerTitleStyle: {
            color: 'white',
            
          },headerStyle: {
            backgroundColor:"#56ab2f",
          },headerTintColor: 'white'}}>
      {props => <SubmitEscrow {...props} extraData={broker} />
               }
      </BrokerStack.Screen>
      <BrokerStack.Screen name = "Notification Center" options={{headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTitleStyle: {
            color: 'white'
          },headerTintColor: 'white'}}>
        {props => <NotificationCenter {...props} extraData={broker}/>
                 }
        </BrokerStack.Screen>
    </BrokerStack.Navigator>
    
  )

  const PaymentTest = () => (
    <BrokerStack.Navigator >
      <BrokerStack.Screen name = "Payment" options={{title: 'Agent Roster', headerTitleStyle: {
            color: 'white'
          },headerStyle: {
            backgroundColor:"#56ab2f",
    
          },headerTintColor: 'white'}}>
      {props => <Payment {...props} extraData={broker} notificationToken={expoPushToken}/>
               }
      </BrokerStack.Screen>
    </BrokerStack.Navigator>
  
  )
  
  return (
    
    <NavigationContainer>
       {broker ? (
         <PaymentTest/>
       ): admin ? (
        <AdminNavigator/>
        ): user ?(
          <UserHomeNavigator/>
        ): (
          <AuthNavigator name="authy"/>
        )}
    </NavigationContainer> 
    
  );
}


async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
     console.log("Access Not Grantes")
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log(token);
  } else {
    alert('Must use physical device for Push Notifications');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }
  console.log(token)
  return token;
}