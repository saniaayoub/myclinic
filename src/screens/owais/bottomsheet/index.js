import {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import CustomButton from '../../../components/Button';
import InfoText from '../../../components/InfoText';
import SmallTag from '../../../components/SmallTag';
import CommonCard from '../../../components/CommonCard';
import {
  BlueStethoscope,
  Plus,
  RightCheveron,
} from '../../../constant/imagePath';
import styles from '../practise/practise-styles';
const {
  fontWeights: {sixHundered},
  color: {placeholder},
  fontSize: {normal},
} = AppStyles;
const FollowUpAppointment = ({reference, onClose}) => {
  const [press, setPress] = useState(false);
  return (
    <RBSheet
      ref={reference}
      animationType="slide"
      customStyles={{
        container: {
          height: '100%',
          padding: moderateScale(17.5),
        },
      }}>
      <View></View>
      <View>
        <Text
          style={[
            styles.mediumBlack,
            AppStyles?.fontWeights?.sevenHundered,
            classes.textCenter,
          ]}>
          Follow Up Appointment
        </Text>
      </View>

      <CommonCard>
        <View style={classes['infoCard']}>
          <View
            style={[
              classes['left'],
              styles.mediumBlack,
              AppStyles?.fontWeights?.sixHundered,
            ]}>
            <Text
              style={[
                styles.mediumBlack,
                AppStyles?.fontWeights?.sevenHundered,
              ]}>
              Maria Hashim Bangash
            </Text>
          </View>
          <View style={classes['rightSide']}>
            <InfoText style={classes['description']} label={`24 , Female`} />
            <InfoText style={classes['phoneNumber']} label={`0333 1234 567`} />
          </View>
        </View>
      </CommonCard>

      <CommonCard style={{marginTop: moderateScale(16)}}>
        <View>
          <View style={classes['top-wrapper']}>
            <View style={classes['rounded-wrapper']}>
              <View style={classes.rounded}>
                <BlueStethoscope />
              </View>
              <View>
                <Text style={classes['service-text']}>Services</Text>
              </View>
            </View>
            <Pressable onPress={() => setPress(prev => !prev)}>
              <View>
                <RightCheveron
                  style={{transform: [{rotate: press ? '90deg' : '0deg'}]}}
                />
              </View>
            </Pressable>
          </View>

          <View style={[classes['tagsWrapper'], {height: press ? 0 : 'auto'}]}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <SmallTag title={`abc (100)`} />
              <SmallTag title={`abc (100)`} />
              <SmallTag title={`abc (100)`} />
              <SmallTag title={`abc (100)`} />
              <SmallTag title={`abc (100)`} />
              <SmallTag title={`abc (100)`} />
            </ScrollView>
            <View style={classes['action']}>
              <Text style={[styles.mediumBlack, {fontWeight: '600'}]}>
                Include More
              </Text>
              <View style={classes['action-wrapper']}>
                <View style={classes['mr-6']}>
                  <Plus />
                </View>
                <Text style={styles.subBlueHeading}>Create New</Text>
              </View>
            </View>
            <View
              style={[
                {
                  marginTop: moderateScale(24),
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                },
              ]}>
              <View style={[classes.feeTag, styles?.smallHeading]}>
                <Text>Ip (Drip) 500</Text>
              </View>

              <View style={[classes.feeTag, styles?.smallHeading]}>
                <Text>Fee Type (500)</Text>
              </View>
              <View style={[classes.feeTag, styles?.smallHeading]}>
                <Text>Fee (00)</Text>
              </View>
              <View style={[classes.feeTag, styles?.smallHeading]}>
                <Text>Fee Type (500)</Text>
              </View>
            </View>
          </View>
        </View>
      </CommonCard>

      <View style={classes['hold-actions']}>
        <CustomButton
          MarginR={12}
          Width={`48%`}
          title={`Back`}
          textColor={AppStyles?.color?.bluePrimary}
          borderColor={`#fff`}
          color={`#fff`}
          onPress={onClose}
        />

        <CustomButton title={`Next Patient`} Width={`48%`} />
      </View>
    </RBSheet>
  );
};

export default FollowUpAppointment;

const classes = StyleSheet.create({
  'mr-6': {
    marginRight: moderateScale(6),
  },
  description: {
    color: placeholder,
    lineHeight: 24,
    fontSize: moderateScale(16),
    fontWeight: '400',
  },
  phoneNumber: {
    fontSize: normal,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    color: AppStyles?.color?.textColor,
    lineHeight: 24,
  },
  infoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  left: {
    width: '55%',
  },
  rightSide: {
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: 'red',
  },
  textCenter: {
    textAlign: 'center',
    borderColor: 'red',
    borderWidth: 1,
  },
  moneyDescriptionStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'right',
  },
  rounded: {
    borderRadius: 999,
    width: moderateScale(48),
    height: moderateScale(48),
    backgroundColor: '#E8EEFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  'rounded-wrapper': {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  'service-text': {
    fontFamily: AppStyles?.fontTypes?.regular,
    fontWeight: AppStyles?.fontWeights?.sixHundered,
    fontSize: moderateScale(16),
    lineHeight: moderateScale(24),
    color: AppStyles?.color?.textColor,
  },
  'top-wrapper': {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagsWrapper: {
    flexDirection: 'row',
  },
  'action-wrapper': {
    flexDirection: 'row',
    alignItems: 'center',
  },
  action: {
    marginTop: moderateScale(24),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagsWrapper: {
    marginTop: moderateScale(16),
    overflow: 'hidden',
  },
  tag: {
    width: 100,
    borderWidth: 1,
    borderColor: 'red',
  },
  services: {
    marginTop: moderateScale(20),
    flexDirection: 'row',
    borderColor: 'red',
    borderWidth: 2,
  },
  'hold-actions': {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(20),
    flexDirection: 'row',
  },
  feeTag: {
    marginRight: moderateScale(8),
    marginTop: moderateScale(8),
    backgroundColor: '#fff',
    borderColor: AppStyles?.color?.greyoutline,
    borderWidth: 1,
    borderRadius: moderateScale(40),
    textAlign: 'center',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(6),
  },
});
