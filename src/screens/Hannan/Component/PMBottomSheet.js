import {Platform, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useRef, useState} from 'react';
import Icon from './Icon';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import FormInput from '../../../components/form';
import CustomButton from '../../../components/Button';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PaymentMethod from './PaymentMethod';
import CheckBox from '@react-native-community/checkbox';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import styless from '../../../GlobalStyles';
import RBSheet from 'react-native-raw-bottom-sheet';
import SMSTerms from '../../../components/SMSTerms';

const PMBottomSheet = ({
  titleButton,
  titleCash,
  titleCard,
  onPressBack,
  onPressYes,
  titleCancel,
  titleSave,
  Payment,
  onPressPaymentConfirm,
  onPressCashPayment,
  onPressCardPayment,
  buttonStyleCard,
  buttonStyleCash,
  toggleCheckBox,
  setToggleCheckBox,
  type,
  disable,
}) => {
  const [activeButton, setActiveButton] = useState(1);
  const refRBSheet = useRef();
  const handlePress = buttonId => {
    setActiveButton(buttonId);
  };

  return (
    <View style={{flex: 1, marginTop: verticalScale(-15)}}>
      {Payment ? (
        <ScrollView>
          <View>
            <View style={{alignSelf: 'center'}}>
              <Icon
                IconType={'MaterialCommunityIcons'}
                iconName={'wallet-outline'}
              />
            </View>
            <Text style={styles.payment}>Payment Method</Text>

            <PaymentMethod
              buttonStyle={buttonStyleCash}
              icon={'true'}
              iconName={'cash-multiple'}
              IconType={'MaterialCommunityIcons'}
              title={titleCash}
              iconViewStyle={{backgroundColor: 'white'}}
              size={moderateScale(25)}
              // onPressPayment={() => handlePress(1)}
              onPressPayment={onPressCashPayment}
            />

            <PaymentMethod
              buttonStyle={buttonStyleCard}
              icon={'true'}
              iconName={'credit-card'}
              IconType={'MaterialIcons'}
              title={titleCard}
              iconViewStyle={{backgroundColor: 'white'}}
              size={moderateScale(25)}
              onPressPayment={onPressCardPayment}
            />
          </View>
          {type ? (
            <View
              style={[styless.checkbox, {marginVertical: moderateScale(10)}]}>
              <CheckBox
                style={{
                  transform: [
                    {
                      scaleX:
                        Platform.OS === 'ios'
                          ? moderateScale(0.7)
                          : moderateScale(1),
                    },
                    {
                      scaleY:
                        Platform.OS === 'ios'
                          ? moderateScale(0.7)
                          : moderateScale(1),
                    },
                  ],
                  marginRight: moderateScale(10),
                  marginTop: moderateScale(3),
                }}
                tintColor={
                  Platform.OS === 'android'
                    ? {
                        true: AppStyles.color.bluePrimary,
                        false: AppStyles.color.white,
                      }
                    : AppStyles.color.textColor
                }
                boxType="square"
                disabled={false}
                onCheckColor={AppStyles.color.bluePrimary}
                shouldRasterizeIOS
                value={toggleCheckBox}
                onValueChange={newValue => {
                  if (toggleCheckBox) {
                    setToggleCheckBox(false);
                  } else {
                    setToggleCheckBox(true);
                  }
                }}
              />

              <Text
                style={[
                  styless.t1,
                  {paddingLeft: 0, width: windowWidth * 0.9},
                ]}>
                I have read and accepted the{' '}
                <Text
                  onPress={() => {
                    refRBSheet.current.open();
                  }}
                  style={styless.hyperT}>
                  {' '}
                  TERMS & CONDITIONS
                </Text>
              </Text>
            </View>
          ) : null}

          <View style={{marginVertical: verticalScale(10)}}>
            <CustomButton
              disabled={disable}
              title={titleButton}
              align={'center'}
              onPress={onPressPaymentConfirm}
            />
          </View>
        </ScrollView>
      ) : (
        <ScrollView>
          <View style={{alignSelf: 'center'}}>
            <Icon IconType={'Feather'} iconName={'file-text'} />
          </View>
          <Text style={styles.PmMessage}>Promotional Message</Text>

          <FormInput
            placeholderText="Enter Name"
            required
            label={'Title'}></FormInput>

          <FormInput
            placeholderText="Enter Message"
            required
            label={'Enter Message'}></FormInput>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginVertical: verticalScale(20),
            }}>
            <View style={{marginRight: scale(10)}}>
              <CustomButton
                title={titleCancel}
                color={'white'}
                borderColor={AppStyles.color.greyoutline}
                fontSize={AppStyles.fontSize.normal}
                Width={widthPercentageToDP('45%')}
                Height={heightPercentageToDP(6)}
                onPress={onPressBack}
              />
            </View>
            <View>
              <CustomButton
                title={titleSave}
                // color={backgroundcolorButtonYes}
                // borderColor={bordercolorButton}
                fontSize={AppStyles.fontSize.normal}
                Width={widthPercentageToDP('45%')}
                Height={heightPercentageToDP(6)}
                onPress={onPressYes}
              />
            </View>
          </View>
        </ScrollView>
      )}

      <RBSheet
        ref={refRBSheet}
        closeOnPressBack={true}
        closeOnPressMask={true}
        closeOnDragDown
        // height={calculateSheetHeight(appData?.contacts?.length)}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,0.5)',
          },
          container: {
            backgroundColor: '#fff',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            height: '80%',
          },
        }}>
        <SMSTerms />
      </RBSheet>
    </View>
  );
};

export default PMBottomSheet;

const styles = StyleSheet.create({
  PmMessage: {
    textAlign: 'center',
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  payment: {
    fontFamily: AppStyles.fontTypes.bold,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    textAlign: 'center',
  },
});
