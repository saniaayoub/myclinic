import React, {useEffect, useRef} from 'react';
import {BackHandler, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RBSheet from 'react-native-raw-bottom-sheet';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale, verticalScale} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import Logo from '../../../assets/images/logo.svg';
import CustomButton from '../../../components/Button';
import FormPass from '../../../components/formPass';
import {useOnboarding} from '../../../context/Onboarding.context';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import Icon from '../../Hannan/Component/Icon';
import {useIsFocused} from '@react-navigation/native';

const OnBoardPassword = ({navigation, route}) => {
  const api = useApi();
  const {otpFlag} = useSelector(state => state.auth);
  const {password, onBoardingRole} = useOnboarding();

  const isFocus = useIsFocused();

  useEffect(() => {
    if (isFocus) {
      password.form.setFieldValue('password', '');
      password.form.setFieldValue('confirmPassword', '');
    }
  }, [isFocus]);

  const ForgotPassword = () => {
    api
      .forgotPass({
        password: password?.form?.values?.password,
        auth: route?.params?.tokenn,
      })
      .then(res => {
        console.log(res.data);
        refRBSheet.current.open();

        // navigation.navigate('Login');
      })
      .catch(err => {
        console.log(err.response);
      });
  };

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('onBoard1');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const refRBSheet = useRef();

  return (
    <ScrollView
      keyboardShouldPersistTaps={'handled'}
      showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* <TouchableOpacity onPress={() => navigation.navigate('onBoard1')}>
          <View
            style={{
              marginLeft: moderateScale(15),
              marginTop: moderateScale(20),
              marginBottom: -moderateScale(30),
            }}>
            <MaterialCommunityIcons
              size={moderateScale(25)}
              color={AppStyles.color.placeholder}
              name={'arrow-left'}
            />
          </View>
        </TouchableOpacity> */}
        <View style={[styles.imgView]}>
          <Logo width={windowWidth * 0.6} height={windowHeight * 0.09} />
        </View>
        <Text style={[styles.H1, {fontSize: AppStyles.fontSize.content}]}>
          {otpFlag ? 'Set Pin Code' : 'Set Pin'}
        </Text>

        <FormPass
          error={password.form.errors.password}
          onChangeText={password.form.handleChange('password')}
          labelValue={password.form.values.password}
          required
          placeholderText="Pin Code"
          max={4}
          keyboardType={'numeric'}
          label="Pin Code"
          showCount={true}
        />

        <FormPass
          error={password.form.errors.confirmPassword}
          labelValue={password.form.values.confirmPassword}
          onChangeText={password.form.handleChange('confirmPassword')}
          required
          placeholderText="Confirm Pin Code"
          max={4}
          keyboardType={'numeric'}
          label="Confirm Pin Code"
          showCount={true}
        />
        {/* <CustomDateTimePicker/> */}
        <View style={[{alignItems: 'center'}, styles.space]}>
          <CustomButton
            onPress={
              otpFlag ? () => ForgotPassword() : password.form.handleSubmit
            }
            disabled={!password?.form?.isValid}
            title={'Save'}
            marginT={wp(6)}
            fontSize={AppStyles.fontSize.normal}
          />
        </View>

        {/* <OtpInput/> */}
      </View>

      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        customStyles={{
          container: {
            height: moderateScale(250),
            borderTopLeftRadius: moderateScale(20),
            borderTopRightRadius: moderateScale(20),
          },
          draggableIcon: {
            backgroundColor: '#9EA2B3',
            width: '10%',
          },
        }}>
        <View style={{alignItems: 'center'}}>
          <Icon
            size={moderateScale(25)}
            IconType={'MaterialCommunityIcons'}
            iconName={'check-outline'}
            iconViewStyle={{
              backgroundColor: '#E6FFF3',
              alignSelf: 'center',
              marginTop: verticalScale(10),
            }}
            color={'#3DCC87'}
          />
          <Text
            style={{
              color: AppStyles.color.textColor,
              fontFamily: AppStyles.fontTypes.bold,
              fontSize: AppStyles.fontSize.HSmall,
              marginTop: verticalScale(10),
            }}>
            Pin Code Set
          </Text>
          <Text
            style={{
              color: '#6B6F80',
              fontFamily: AppStyles.fontTypes.regular,
              fontSize: AppStyles.fontSize.normalSmall,
              marginTop: verticalScale(5),
            }}>
            You have successfully set your pin code
          </Text>

          <View style={{marginTop: verticalScale(20)}}>
            <CustomButton
              title={'Okay'}
              align={'center'}
              onPress={() => {
                refRBSheet.current.close(), navigation.navigate('Login');
              }}
            />
          </View>
        </View>
      </RBSheet>
    </ScrollView>
  );
};

export default OnBoardPassword;
