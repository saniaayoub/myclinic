import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  Platform,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../AppStyles';
import {useApi} from '../api';
import {setLoader} from '../redux/actions';
import {windowHeight, windowWidth} from '../utils/Dimensions';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import RBSheeet from '../components/BottomSheet';
import {PopUp} from '../components/Popup';
import {useDrawerStatus} from '@react-navigation/drawer';
const CustomDrawer = props => {
  const {navigate} = useNavigation();
  const {userName, userData, role, clinicDetails} = useSelector(
    state => state.auth,
  );

  const dispatch = useDispatch();
  const [user, setUser] = useState([]);
  const [paid, setPaid] = useState(null);
  const [unpaid, setUnPaid] = useState(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const isFocus = useIsFocused();
  const refRBSheet1 = useRef();
  const isDrawerOpen = useDrawerStatus() === 'open';
  const api = useApi();
console.log(clinicDetails[0], 'clinicDetails')
  useEffect(() => {
    if (isDrawerOpen) {
      getpaidSubs();
      getUnpaidSubs();
      setIsEnabled(false);
      // console.log(isFocus, 'focuss');
    }
  }, [isDrawerOpen]);

  const getUnpaidSubs = () => {
    // dispatch(setLoader(true));
    api
      .getUnPaidSubscription()
      .then(res => {
        console.log(res.data, 'unpaid');
        setUnPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        console.log(err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };
  let a = Number(
    clinicDetails[0]?.subscriptionRemaining?.substring(
      2,
      clinicDetails[0]?.subscriptionRemaining?.length,
    ),
  );

  const getpaidSubs = p => {
    // dispatch(setLoader(true));
    api
      .getPaidSubscription()
      .then(res => {
        console.log(res.data, 'paid');
        setPaid(res?.data?.body?.rows[0]);
      })
      .catch(err => {
        console.log(err.response);
        api.sessionTimeOut(err);
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const toggleSwitch = () => {
    refRBSheet1.current.open();
  };

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.color.bluePrimary}}>
      <View
        style={{
          // height: role === 'Doctor' ? windowHeight * 0.25 : null,
          height: windowHeight * 0.1,
          backgroundColor: AppStyles.color.bluePrimary,
          alignItems: 'center',
          // marginTop: windowHeight * 0.02,
          marginHorizontal: windowWidth * 0.02,
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: AppStyles.color.bluePrimary,
          }}>
          {/* <UserAvatar
            bgColor={'#fff'}
            textColor={AppStyles.color.bluePrimary}
            size={moderateScale(60)}
            name={userName}
          /> */}
        </View>

        <View
          style={{
            backgroundColor: AppStyles.color.bluePrimary,
            // marginVertical: windowHeight * 0.02,
            marginTop: moderateScale(20),
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View>
              <Text
                style={{
                  color: '#fff',
                  fontSize: AppStyles.fontSize.normal,
                  fontFamily: AppStyles.fontTypes.semiBold,
                  textAlign: 'center',
                }}>
                {`${clinicDetails[0]?.title}. `} {userName}
              </Text>
              {/* <Text
                style={{
                  color: '#fff',
                  fontSize: AppStyles.fontSize.small,
                  fontFamily: AppStyles.fontTypes.regular,
                  // textAlign: 'center',
                }}>
                Physician
              </Text> */}
            </View>
          </View>

          {clinicDetails[0]?.assignedNoOfSMS -
            clinicDetails[0]?.consumedNoOfSMS >=
            0 && role === 'Doctor' ? (
            <Text
              style={{
                color: '#fff',
                fontSize: AppStyles.fontSize.normal,
                fontFamily: AppStyles.fontTypes.regular,
                textAlign: 'center',
              }}>
              {`Remaining SMS: ${
                clinicDetails[0]?.assignedNoOfSMS -
                clinicDetails[0]?.consumedNoOfSMS
              } 
              `}
            </Text>
          ) : null}
        </View>

        <View
          style={{
            borderColor: '#fff',
            borderBottomWidth: 1,
            width: '90%',
          }}
        />
      </View>

      {/* </View> */}

      <DrawerContentScrollView {...props}>
        <View
          style={{
            flex: 1,
            marginTop:
              Platform.OS === 'ios' ? -moderateScale(65) : moderateScale(20),
          }}>
          <DrawerItemList {...props} />
        </View>

        <TouchableOpacity
          onPress={() => {
            api
              .logout()
              .then(() => {})
              .catch(e => console.log(e, 'logout err'));
          }}
          style={{
            flexDirection: 'row',
            marginVertical: moderateScale(15),
            marginLeft: moderateScale(15),
            alignItems: 'center',
          }}>
          <MaterialIcons
            name={'logout'}
            size={moderateScale(22)}
            color="#fff"
          />
          <Text
            style={[
              {
                color: '#fff',
                fontFamily: AppStyles.fontTypes.semiBold,
                fontSize: AppStyles.fontSize.normal,
                textAlign: 'left',
                alignSelf: 'flex-start',
                marginLeft: moderateScale(15),
                marginBottom: moderateScale(5),
              },
            ]}>
            Logout
          </Text>
        </TouchableOpacity>
        <View style={styles.subscriptionView}>
          <Text style={styles.subsText}>
            Your Subscription will expire in{' '}
            <Text style={styles.days}>
              {clinicDetails[0]?.subscriptionRemaining?.substring(
                2,
                clinicDetails[0]?.subscriptionRemaining?.length,
              )}{' '}
              Days
            </Text>
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigate('Subscription')}>
            <Text style={styles.renew}>
              {a <= 30 ? 'Renew Now' : 'Extend Now'}
            </Text>
          </TouchableOpacity>
        </View>

       <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={styles.doc}>Doctor</Text>
          <Switch
            trackColor={{false: '#767577', true: '#8FAEFC'}}
            thumbColor={isEnabled ? AppStyles.color.white : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
            style={{
              marginTop: moderateScale(3),
              marginHorizontal: moderateScale(10),
            }}
          />
          <Text style={[styles.doc, {marginLeft: scale(0)}]}>Walk In</Text>
        </View> 
      </DrawerContentScrollView>

      <RBSheeet refRBSheet={refRBSheet1} height={moderateScale(280)}>
        {PopUp({
          refRBSheet: refRBSheet1,
          title: 'Walk In Patient',
          description:
            'Are you sure you want to switch Walk In Patient account?',
          icon: 'users',
          btnText: 'Yes',
          function: () => {
            setIsEnabled(!isEnabled);
            refRBSheet1.current.close();
            navigate('Settings', {screen: 'Walk-in'});
          },
        })}
      </RBSheeet>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  subscriptionView: {
    backgroundColor: '#DCDEE6',
    borderWidth: 1,
    borderColor: '#E8EEFF',
    marginHorizontal: windowWidth * 0.04,
    marginVertical: verticalScale(20),
    paddingVertical: verticalScale(15),
    borderRadius: moderateScale(10),
  },

  button: {
    marginTop: verticalScale(10),
    borderWidth: 1,
    alignItems: 'center',
    marginHorizontal: scale(20),
    backgroundColor: 'white',
    borderColor: '#DCDEE6',
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(20),
  },

  subsText: {
    textAlign: 'center',
    marginHorizontal: scale(10),
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  renew: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
    paddingBottom: 2.5,
  },

  days: {
    color: AppStyles.color.bluePrimary,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normalSmall,
  },
  doc: {
    color: 'white',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: moderateScale(16),
  },
});
