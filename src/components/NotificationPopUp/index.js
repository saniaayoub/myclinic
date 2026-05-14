import React, {useEffect, useRef} from 'react';
import {Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../AppStyles';
import styles from '../../GlobalStyles';
import {setRBSheetRef} from '../../redux/actions';
import CustomButton from '../Button';
import {moderateScale} from 'react-native-size-matters';
import {windowWidth} from '../../utils/Dimensions';

const Notification = ({onPress}) => {
  const dispatch = useDispatch();

  const {notificationData} = useSelector(state => state.auth);
  const refRBSheet1 = useRef();

  useEffect(() => {
    refRBSheet1?.current.close();
    if (refRBSheet1?.current) {
      setTimeout(() => {
        dispatch(setRBSheetRef({current: refRBSheet1.current}));
      }, 1000);
    }
  }, [refRBSheet1]);

  const RenderNotificationData = notificationData => {
    return (
      <View style={{flex: 1}}>
        <View
          style={[
            {
              backgroundColor: AppStyles.color.white,
              alignItems: 'center',
              width: wp(100),
              alignSelf: 'baseline',
            },
          ]}>
          <View
            style={{
              backgroundColor: AppStyles.color.greyoutline,
              width: moderateScale(30),
              height: moderateScale(3),
              marginVertical: moderateScale(10),
              borderRadius: moderateScale(5),
            }}
          />
          <View
            style={{
              alignItems: 'center',
              borderRadius: moderateScale(48 / 2),
              backgroundColor: AppStyles.color.bluePrimary3,
              minWidth: moderateScale(48),
              minHeight: moderateScale(48),
              justifyContent: 'center',
              marginVertical: moderateScale(5),
            }}>
            <MaterialCommunityIcons
              name={notificationData?.icon}
              size={moderateScale(24)}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text
            style={[
              styles.H2,
              {
                paddingLeft: 0,
                fontSize: AppStyles.fontSize.HSmall,
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            {notificationData?.title}
          </Text>
          <Text
            style={[
              styles.textSmall,
              {
                fontSize: AppStyles.fontSize.normalSmall,
                paddingHorizontal: AppStyles.globalPads.all,
                paddingTop: moderateScale(10),
                paddingBottom: moderateScale(15),
                color: AppStyles.color.placeholder,
                alignItems: 'flex-start',
                lineHeight: moderateScale(20),
              },
            ]}>
            {notificationData?.description}
          </Text>
        </View>

        <View style={styles.buttonView}>
          <CustomButton
            Width={windowWidth * 0.9}
            align={'center'}
            title={'OKAY'}
            onPress={() => {
              onPress ? onPress(notificationData) : console.log('no onpress');
              refRBSheet1.current.close();
            }}
          />
        </View>
      </View>
    );
  };

  return (
    <View>
      <RBSheet
        ref={refRBSheet1}
        closeOnPressBack={false}
        closeOnPressMask={false}
        closeOnDragDown={false}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height:
              notificationData?.id === 16
                ? moderateScale(280)
                : moderateScale(240),
          },
        }}>
        {RenderNotificationData(notificationData)}
      </RBSheet>
    </View>
  );
};

export default Notification;
