import React, {Component} from 'react'
  import {View, StyleSheet, TouchableOpacity, Text} from 'react-native'
  import {notificationManager} from './src/services/NotificationManager'
  import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

  const Tab = createBottomTabNavigator();
import Cadastro from "./src/Telas/Cadastro";
import Listagem from "./src/Telas/Listagem";
import Icon from 'react-native-vector-icons/Ionicons';

  export default class App extends Component {
    constructor(props) {
      super(props)
      this.localNotify = null;
    }

    render() {
      return(
       
       <NavigationContainer>
         <Tab.Navigator 
           initialRouteName=""
           screenOptions={({route}) => ({
           tabBarIcon: ({ focused, color, size}) => {
             let iconName;
             if (route.name === "Listagem") {
               iconName = focused
               ? 'list'
               : 'list-outline'
             } else if (route.name === "Cadastro") {
               iconName = focused
               ? 'pencil'
               : 'pencil-outline'
             } 
             return <Icon name={iconName} size={size} color={color} />
           },
           tabBarActiveTintColor: 'deepskyblue',
           tabBarInactiveTintColor: 'black'
         })}
         >
           <Tab.Screen name='Listagem' component={Listagem} />
           <Tab.Screen name='Cadastro' component={Cadastro} />
         </Tab.Navigator>
       </NavigationContainer>
     
      )
     }
    
    componentDidMount() {
      this.localNotify = notificationManager
      this.localNotify.configure()
    }

    onPressSendNotification = () => {
      this.localNotify.showNotification(
        1,
        "Esse é o CUPOM",
        "",
        {}, // data
        {} // options
      )
      this.localNotify.showNotification(
        2,
        "Esse é bem humorada sobre a próxima refeição",
        "",
        {}, // data
        {} // options
      )
      this.localNotify.showNotification(
        3,
        "Essas são ofertas",
        "",
        {}, // data
        {} // options
      )
    }

    onPressCancelAllLocalNotification = () => {
      this.localNotify.cancelAllLocalNotification()
    }

    render() {
      let {container, button} = styles

      return(
        <View style={container}>
          <TouchableOpacity 
            style={button}
            onPress={this.onPressSendNotification}
          >
            <Text>Enviar notificação</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={button}
            onPress={this.onPressCancelAllLocalNotification}>
            <Text>Cancelar notificações</Text>
          </TouchableOpacity>
        </View>
      )
    }
  }

  /* Estilização do projeto */
  const styles = StyleSheet.create({
    container: {
      flex: 1, 
      alignItems: 'center',
      justifyContent: 'center'
    },
    button: {
      alignItems: 'center',
      backgroundColor: '#DDDDDD',
      padding: 10,
      width: 200,
      marginTop: 10
    }
  });