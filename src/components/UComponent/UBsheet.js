import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from '../../screens/Hannan/Component/Icon';
import CustomButton from '../Button';
import {AppStyles} from '../../AppStyles';
const UBsheet = ({
  onPressCancel,
  onPressConfirm,
  onPressOkay,
  okayButton,
  title,
  subtitle,
  iconName,
  IconType,
  iconColor,
  iconBackgroundColor,
  prompt,
  titleTestMed,
  medicine,
  medType,
  dosage,
  frequency,
  duration,
  remarks,
  removeButton,
  editButton,
}) => {
  const [selected, setSelected] = useState('');
  console.log(remarks, 'h');
  return (
    <View style={styles.container}>
      {prompt ? (
        <View>
          <Icon
            iconName={iconName}
            IconType={IconType}
            size={moderateScale(20)}
            color={iconColor}
            iconViewStyle={iconBackgroundColor}
          />
          <Text style={styles.text}>{title}</Text>
          <Text style={styles.confirm}>{subtitle}</Text>

          {okayButton ? (
            <CustomButton
              title={'Okay'}
              color={'white'}
              borderColor={AppStyles.color.greyoutline}
              align={'center'}
              marginT={verticalScale(15)}
              marginB={verticalScale(10)}
              onPress={onPressOkay}
            />
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: verticalScale(15),
              }}>
              <CustomButton
                title={'Cancel'}
                Width={'47%'}
                MarginR={scale(5)}
                color={'white'}
                borderColor={AppStyles.color.greyoutline}
                onPress={onPressCancel}
              />
              <CustomButton
                title={'Confirm'}
                Width={'47%'}
                onPress={onPressConfirm}
              />
            </View>
          )}
        </View>
      ) : (
        <View style={styles.testmainView}>
          <Text style={styles.thyroidText}>{titleTestMed}</Text>

          {medicine && (
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: verticalScale(5),
                }}>
                <Text style={styles.type}>Medicine type</Text>
                <Text style={styles.answer}>Tablet</Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: verticalScale(5),
                }}>
                <Text style={styles.type}>Dosage Unit</Text>
                <Text style={styles.answer}>{dosage}</Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: verticalScale(5),
                }}>
                <Text style={styles.type}>Duration</Text>
                <Text style={styles.answer}>{duration}</Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginVertical: verticalScale(5),
                }}>
                <Text style={styles.type}>Frequency</Text>
                <Text style={styles.answer}>{frequency}</Text>
              </View>
            </View>
          )}

          <Text style={styles.remarks}>Remarks</Text>

          <View style={styles.remarksView}>
            <Text style={styles.enter}>{remarks}</Text>
          </View>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <TouchableOpacity
              style={[
                styles.buttonView,
                {
                  borderColor:
                    selected === 'Remove'
                      ? AppStyles.color.bluePrimary
                      : AppStyles.color.greyoutline,
                },
              ]}
              onPress={() => {
                setSelected('Remove');
                removeButton();
              }}>
              <AntDesign
                name="delete"
                size={moderateScale(20)}
                color={
                  selected === 'Remove'
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
              />
              <Text
                style={[
                  styles.remove,
                  {
                    color:
                      selected === 'Remove'
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder,
                  },
                ]}>
                Remove
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.buttonView,
                {
                  borderColor:
                    selected === 'Edit'
                      ? AppStyles.color.bluePrimary
                      : AppStyles.color.greyoutline,
                },
              ]}
              onPress={() => {
                setSelected('Edit');
                editButton();
              }}>
              <MaterialCommunityIcons
                name="pencil-outline"
                size={moderateScale(20)}
                color={
                  selected === 'Edit'
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.placeholder
                }
              />
              <Text
                style={[
                  styles.remove,
                  {
                    color:
                      selected === 'Edit'
                        ? AppStyles.color.bluePrimary
                        : AppStyles.color.placeholder,
                  },
                ]}>
                Edit
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: AppStyles.globalPads.all,
  },
  text: {
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.HSmall,
    fontFamily: AppStyles.fontTypes.bold,
    textAlign: 'center',
    marginVertical: verticalScale(5),
  },
  confirm: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
    textAlign: 'center',
    color: AppStyles.color.placeholder,
  },
  testmainView: {
    // marginTop: verticalScale(-20),
  },
  thyroidText: {
    color: AppStyles.color.textColor,
    textAlign: 'center',
    fontFamily: AppStyles.fontTypes.bold,
    fontSize: AppStyles.fontSize.HSmall,
  },
  remarks: {
    color: AppStyles.color.textColor,
    fontFamily: AppStyles.fontTypes.semiBold,
    fontSize: AppStyles.fontSize.normal,
  },
  remarksView: {
    backgroundColor: AppStyles.color.inputbg,
    height: verticalScale(150),
    borderRadius: moderateScale(5),
    marginTop: verticalScale(3),
  },
  enter: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normal,
    padding: moderateScale(10),
    color: '#838799',
  },
  buttonView: {
    borderWidth: 1,
    borderColor: AppStyles.color.bluePrimary,
    width: '48.5%',
    alignItems: 'center',
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    marginVertical: verticalScale(10),
  },
  remove: {
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.verySmall,
    color: AppStyles.color.bluePrimary,
  },
  type: {
    color: AppStyles.color.placeholder,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.regular,
  },
  answer: {
    color: '#3E414C',
    fontFamily: AppStyles.fontTypes.regular,
    fontSize: AppStyles.fontSize.normalSmall,
  },
});

export default UBsheet;
