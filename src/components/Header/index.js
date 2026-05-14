import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../AppStyles';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import DropDownPicker from 'react-native-dropdown-picker';
import styles from '../../GlobalStyles';
import NotificationModal from '../NotificaltionModal';
import {useDispatch, useSelector} from 'react-redux';
import {setAccessToken} from '../../redux/actions';
import {useApi} from '../../api';
import {moderateScale} from 'react-native-size-matters';

const Header = ({navigation, notificationPress}) => {
  return (
    <View style={styless.main}>
      <View
        style={{
          width: '10%',
        }}>
        <TouchableOpacity
          onPress={() => {
            console.log('here');
            navigation.openDrawer();
          }}
          style={styless.menu}>
          <View>
            <MaterialIcons
              size={wp(6)}
              name={'menu'}
              color={AppStyles.color.placeholder}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* <View
        style={{
          width: '10%',
        }}>
        <TouchableOpacity
          onPress={() => {
            setOpen(!open);
          }}
          style={styless.bellIcon}>
          <View>
            <MaterialCommunityIcons
              size={wp(6)}
              name={'bell-ring-outline'}
              color={AppStyles.color.placeholder}
            />
          </View>
        </TouchableOpacity>
        <NotificationModal
          modalVisible={open}
          setModalVisible={setOpen}
          navigation={navigation}
        />
      </View> */}
    </View>
  );
};

export default Header;
const styless = StyleSheet.create({
  main: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    paddingRight: wp(5),
  },
  menu: {
    width: 50,
    margin: wp(5),
    justifyContent: 'flex-start',
  },
  bellIcon: {
    width: 50,
    margin: wp(5),
    justifyContent: 'flex-start',
  },
});
