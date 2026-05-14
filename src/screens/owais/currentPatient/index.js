import {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import CustomButton from '../../../components/Button';
import CommonCard from '../../../components/CommonCard';
import InfoText from '../../../components/InfoText';
import Takenservice from '../../../components/TakenService';
import {
  Calendar,
  Diagnosis,
  Percentage,
  Pill,
  Stethoscope,
} from '../../../constant/imagePath';
import FollowUpAppointment from '../bottomsheet';
import styles from '../practise/practise-styles';
const CurrentPatient = () => {
  const [accordionOpen, setAccordionOpen] = useState(-1);
  const handlePressablePress = index => {
    setAccordionOpen(prevIndex => (prevIndex === index ? -1 : index));
  };
  const openBottomSheet = () => {
    bottomSheetRef.current.open();
  };
  const closeBottomSheet = () => {
    bottomSheetRef.current.close();
  };
  const bottomSheetRef = useRef();
  return (
    <>
      <View style={classes.wrapper}>
        <CustomButton title={`open Bottomsheet`} onPress={openBottomSheet} />
        <CommonCard>
          <View style={classes['infoCard']}>
            <View style={classes['left']}>
              <Text style={classes.h1}>Maria Hashim Bangash</Text>
            </View>
            <View style={classes['rightSide']}>
              <InfoText style={classes['moneyDescriptionStrip']}>
                <View style={classes['imgWrapper']}>
                  <MaterialCommunityIcons
                    name={'cash-multiple'}
                    size={wp(6)}
                    color={AppStyles?.color?.bluePrimary}
                  />
                </View>
                <View>
                  <Text style={classes?.blue}>R2. 5,500</Text>
                </View>
              </InfoText>
              <InfoText label={`Walk in Patient`} style={classes.green} />
            </View>
          </View>
          <View style={[classes.infoCard, classes?.mt4]}>
            <Text style={[classes.h1, classes.fw400]}>3332 898123</Text>
            <InfoText label={`24 , Female`} />
          </View>
        </CommonCard>
        {/* ====== Render all Taken Services Lists */}
        <Takenservice
          title={`Diagnosis`}
          tags={['abc (123)']}
          isOpen={accordionOpen === 0}
          onPressablePress={() => {
            handlePressablePress(0);
          }}>
          <Diagnosis />
        </Takenservice>
        <Takenservice
          isOpen={accordionOpen === 1}
          title={`Prescribe`}
          tags={['abc (123)']}
          onPressablePress={() => {
            handlePressablePress(1);
          }}>
          <Pill />
        </Takenservice>
        <Takenservice
          isOpen={accordionOpen === 2}
          title={`Services(s)`}
          tags={['abc (123)']}
          onPressablePress={() => {
            handlePressablePress(2);
          }}>
          <Stethoscope />
        </Takenservice>
        <Takenservice
          isOpen={accordionOpen === 3}
          title={`Follow Up Appointment1`}
          tags={['abc (123)']}
          onPressablePress={() => {
            handlePressablePress(3);
          }}>
          <Calendar />
        </Takenservice>
        <Takenservice
          isOpen={accordionOpen === 4}
          title={`Additional Charges`}
          tags={['abc (123)']}
          onPressablePress={() => {
            handlePressablePress(4);
          }}>
          <Calendar />
        </Takenservice>
        <Takenservice
          isOpen={accordionOpen === 5}
          title={`Waive Fee`}
          tags={['abc (123)']}
          onPressablePress={() => {
            handlePressablePress(5);
          }}>
          <Percentage />
        </Takenservice>

        <CommonCard style={classes['totalWrapper']}>
          <View>
            <Text style={classes['mainHeading']}>Grand Total</Text>
          </View>
          <View>
            <Text style={styles.subBlueHeading}>Rs. 550$</Text>
          </View>
        </CommonCard>

        <View style={classes['actionWrapper']}>
          <CustomButton
            MarginR={12}
            Width={`48%`}
            title={`Back`}
            textColor={AppStyles?.color?.bluePrimary}
            borderColor={`#fff`}
            color={`#fff`}
          />

          <CustomButton title={`Next Patient`} Width={`48%`} />
        </View>
      </View>
      <FollowUpAppointment
        reference={bottomSheetRef}
        onClose={closeBottomSheet}
      />
    </>
  );
};

export default CurrentPatient;

const classes = StyleSheet.create({
  mt4: {
    marginTop: moderateScale(4),
  },
  actionWrapper: {
    // paddingHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
    flexDirection: 'row',
  },
  h1: {
    color: AppStyles?.textColor,
    fontWeight: '600',
    fontSize: AppStyles?.fontSize?.HSmall,
    lineHeight: 24,
  },
  'adjust-width': {
    width: '50%',
  },

  fw400: {
    fontWeight: '400',
    fontSize: moderateScale(16),
  },
  left: {
    width: '55%',
  },
  wrapper: {
    padding: 20,
  },

  infoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imgWrapper: {
    justifyContent: 'center',
    paddingRight: 6,
    alignItems: 'center',
    marginTop: moderateScale(5),
  },
  moneyDescriptionStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'right',
  },
  rightSide: {
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: 'red',
  },
  blue: {
    color: AppStyles?.color?.bluePrimary,
    fonrWeight: moderateScale(600),
    fontSize: AppStyles?.fontSize?.normal,
    lineHeight: moderateScale(20),
    fontFaimly: AppStyles?.fontTypes?.regular,
  },
  green: {
    marginTop: moderateScale(4),
    color: AppStyles?.color?.greenOutline,
  },
  lastInfo: {
    fontWeight: '400',
    color: AppStyles?.color?.placeholder,
  },
  rightSide: {
    width: '45%',
  },
  //

  relevantIcon: {
    marginRight: moderateScale(12),
  },

  blue: {
    color: AppStyles?.color?.bluePrimary,
    fonrWeight: moderateScale(600),
    fontSize: AppStyles?.fontSize?.normal,
    lineHeight: moderateScale(20),
    fontFaimly: AppStyles?.fontTypes?.regular,
  },

  mainHeading: {
    color: AppStyles?.color?.textColor,
    fonrWeight: moderateScale(600),
    fontSize: AppStyles?.fontSize?.HSmall,
    lineHeight: moderateScale(20),
    fontFaimly: AppStyles?.fontTypes?.regular,
  },
  totalWrapper: {
    marginTop: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
