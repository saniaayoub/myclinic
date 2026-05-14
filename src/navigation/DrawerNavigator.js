import {createDrawerNavigator} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useSelector} from 'react-redux';
import {AppStyles} from '../AppStyles';
import Subscribe from '../assets/images/subscribe.svg';
import {windowWidth} from '../utils/Dimensions';
import {
  Appointments,
  DashboardStack,
  HelpStack,
  PatientStack,
  QueueStack,
  SettingStack,
  StatsStack,
  SubscriptionStack,
} from './AppStack';
import CustomDrawer from './customDrawer';
import MyTabs from './TabNavigator';
import {useApi} from '../api';
import Statistics from '../screens/App/Statistics';
import PendingPayments from '../screens/App/Patients/unpaid';

const Drawer = createDrawerNavigator();

const DrawerStack = () => {
  const navigation = useNavigation();
  const api = useApi();
  const {role, clinicDetails} = useSelector(state => state.auth);
  const drawerLabelStyle = {
    color: '#fff',
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginLeft: -moderateScale(15),
    marginBottom: moderateScale(5),
  };

  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: AppStyles.color.white,
        drawerInactiveTintColor: AppStyles.color.white,
        // drawerLabel:{},
        drawerStyle: {
          width: windowWidth * 0.55,
        },
        drawerItemStyle: {
          width: windowWidth * 0.55,
          marginBottom:
            Platform.OS == 'ios' ? -moderateScale(5) : -moderateScale(15),
          justifyContent: 'flex-start',
        },
      }}>
      <Drawer.Screen
        name="Dashboard"
        // component={SettingStack}
        component={MyTabs}
        options={{
          drawerItemStyle: {display: 'none'},
        }}
      />

      <Drawer.Screen
        name="Home"
        component={MyTabs}
        options={{
          drawerIcon: ({color}) => (
            <Octicons name={'home'} size={moderateScale(22)} color="#fff" />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />

      <Drawer.Screen
        name="Queue"
        component={QueueStack}
        options={{
          drawerIcon: ({color}) => (
            <MaterialCommunityIcons
              name={'plus-box-multiple-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />
      {clinicDetails[0]?.isAppointment && (
        <Drawer.Screen
          name="Schedule"
          component={Appointments}
          options={{
            drawerIcon: ({color}) => (
              <MaterialCommunityIcons
                name={'calendar-range-outline'}
                size={moderateScale(22)}
                color="#fff"
              />
            ),
            drawerLabelStyle: drawerLabelStyle,
          }}
        />
      )}

      <Drawer.Screen
        name="Patients"
        component={PatientStack}
        options={{
          drawerIcon: ({color}) => (
            <Ionicons
              name={'person-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />
      <Drawer.Screen
        name="Payments"
        component={PatientStack}
        initialParams={{screen: 'PatientsPending'}}
        options={{
          drawerIcon: ({color}) => (
            <MaterialIcons
              name={'payments'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />
      <Drawer.Screen
        name="Statistics"
        component={StatsStack}
        options={{
          drawerIcon: ({color}) => (
            <Ionicons
              name={'stats-chart-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />

      {role === 'Doctor' ? (
        <Drawer.Screen
          name="Subscription"
          component={SubscriptionStack}
          options={{
            drawerIcon: ({color}) => (
              <Subscribe style={{marginLeft: moderateScale(3)}} />
            ),
            drawerLabelStyle: {
              ...drawerLabelStyle,
              marginLeft: -moderateScale(10),
            },
          }}
        />
      ) : null}

      {role === 'PA' ? (
        <Drawer.Screen
          name="Appointments"
          component={Appointments}
          options={{
            drawerIcon: ({color}) => (
              <Subscribe style={{marginLeft: moderateScale(3)}} />
            ),
            drawerLabelStyle: {
              ...drawerLabelStyle,
              marginLeft: -moderateScale(10),
            },
          }}
        />
      ) : null}

      <Drawer.Screen
        name="Settings"
        component={SettingStack}
        options={{
          drawerIcon: ({color}) => (
            <Ionicons
              name={'settings-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />

      {/* <Drawer.Screen
        name="Sms Package"
        component={SmsStack}
        options={{
          drawerIcon: ({color}) => (
            <Ionicons
              name={'settings-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      /> */}

      <Drawer.Screen
        name="Help"
        component={HelpStack}
        options={{
          drawerIcon: ({color}) => (
            <MaterialCommunityIcons
              name={'information-outline'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      />
      {/* 
      <Drawer.Screen
        name="Logout"
        component={HelpStack}
        options={{
          drawerIcon: ({color}) => (
            <MaterialIcons
              name={'logout'}
              size={moderateScale(22)}
              color="#fff"
            />
          ),
          drawerLabelStyle: drawerLabelStyle,
        }}
      /> */}

      {/* <Drawer.Screen
            name="PatientFilled"
            component={SelfFilled}
          
            options={{
              drawerIcon: ({color}) => (
                <MaterialCommunityIcons
                  name={'bookmark-check-outline'}
                  size={moderateScale(22)}
                  color="#fff"
                />
              ),
              drawerLabelStyle: drawerLabelStyle,
            }}
          />     */}
    </Drawer.Navigator>
  );
};

export default DrawerStack;
const styles = StyleSheet.create({
  image: {
    width: 40,
    height: 40,
  },
});
