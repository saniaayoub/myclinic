import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Simple from 'react-native-vector-icons/SimpleLineIcons';
import {
  Appointments,
  DashboardStack,
  PatientStack,
  QueueStack,
  StatsStack,
} from './AppStack';
import HomeScreen1 from '../screens/App/HomeScreen1';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../AppStyles';
import Material from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunity from 'react-native-vector-icons/MaterialCommunityIcons';
import PatientTab from '../assets/images/patient_List.svg';
import PatientBlue from '../assets/images/patient_blue.svg';
import {Platform} from 'react-native';
import Statistics from '../screens/App/Statistics';
import { useSelector } from 'react-redux';
const Tab = createBottomTabNavigator();

const MyTabs = ({role}) => {
  const {clinicDetails} = useSelector(state => state.auth);
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarStyle: {
          padding: moderateScale(10),
          height: verticalScale(70),
        },
        tabBarLabelStyle: {
          fontFamily: AppStyles.fontTypes.regular,
          fontSize: AppStyles.fontSize.small,
          marginBottom:
            Platform.OS === 'ios' ? moderateScale(3) : moderateScale(10),
        },
        tabBarIcon: ({focused, color, size}) => {
          if (route.name === 'Home') {
            return (
              <Simple
                name={'home'}
                color={
                  focused
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
                size={moderateScale(20)}
              />
            );
          } else if (route.name === 'Queue') {
            return (
              <Material
                name={'queue'}
                color={
                  focused
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
                size={moderateScale(20)}
              />
            );
          }
          // calendar-range-outline
          else if (route.name === 'Schedule') {
            return (
              <MaterialCommunity
                name={'calendar-range-outline'}
                color={
                  focused
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
                size={moderateScale(20)}
              />
            );
          } else if (route?.name === 'Patients') {
            return focused ? <PatientBlue /> : <PatientTab />;
          } else if (route.name === 'Statistics') {
            return (
              <EvilIcons
                name={'chart'}
                color={
                  focused
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
                size={moderateScale(35)}
              />
            );
          }
          // return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerShown: false,
      })}
      tabBarOptions={{
        activeTintColor: AppStyles.color.bluePrimary,
        inactiveTintColor: AppStyles.color.placeholder,
      }}>
      <Tab.Screen name="Home" component={DashboardStack} />
      <Tab.Screen name="Queue" component={QueueStack} />
      {/* {} */}
      {
        clinicDetails[0]?.isAppointment && (
          <Tab.Screen name="Schedule" component={Appointments} />
      )}
      <Tab.Screen name="Patients" component={PatientStack} />
      <Tab.Screen name="Statistics" component={StatsStack} />
    </Tab.Navigator>
  );
};

export default MyTabs;
