import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {windowHeight} from '../../../utils/Dimensions';

const ActionSection = ({
  selectedAction,
  setSelectedHandler,
  waiting,
  getFullDetails,
  sendNextHandler,
  diagnosisHandler,
  prescribeHandler,
  followUpHandler,
  isActive,
}) => {
  const buttonActions = [
    {
      id: 'next',
      label: 'Send Next',
      iconType: MaterialIcons,
      iconName: 'queue-play-next',
      handler: sendNextHandler,
      disabled: !isActive,
    },
    {
      id: 'diagnosis',
      label: 'Diagnosis',
      iconType: MaterialCommunityIcons,
      iconName: 'calendar-outline',
      handler: diagnosisHandler,
      disabled: waiting,
    },
    {
      id: 'prescribe',
      label: 'Prescribe',
      iconType: MaterialCommunityIcons,
      iconName: 'pill',
      handler: prescribeHandler,
      disabled: waiting,
    },
    // Uncomment this if you want to add the Follow Up option back
    // {
    //   id: 'followup',
    //   label: 'Follow Up',
    //   iconType: MaterialIcons,
    //   iconName: 'date-range',
    //   handler: followUpHandler,
    //   disabled: waiting,
    // },
    {
      id: 'more',
      label: 'View More',
      iconType: MaterialIcons,
      iconName: 'more-vert',
      handler: getFullDetails,
      disabled: waiting,
    },
  ];
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styless.buttonView, {width: '100%'}]}>
      {buttonActions.map(action => {
        const isSelected = selectedAction === action.id;
        const IconComponent = action.iconType;

        return (
          <TouchableOpacity
            key={action.id}
            disabled={action.disabled}
            style={[
              styless.wrapper,
              {
                opacity: waiting ? 0.5 : 1,
                borderColor: isSelected
                  ? AppStyles.color.bluePrimary
                  : AppStyles.color.greyoutline,
              },
            ]}
            onPress={() => {
              setSelectedHandler(action.id);
              action.handler();
            }}>
            <View style={styless.action}>
              <IconComponent
                name={action.iconName}
                size={moderateScale(25)}
                color={
                  isSelected
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.neutral
                }
              />
            </View>
            <Text
              style={[
                styles.t1,
                styless.text,
                {
                  color: isSelected
                    ? AppStyles.color.bluePrimary
                    : AppStyles.color.neutral,
                },
              ]}>
              {action.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default ActionSection;

const styless = StyleSheet.create({
  buttonView: {
    height: windowHeight * 0.1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  wrapper: {
    width: '23%',
    height: moderateScale(60),
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  action: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: AppStyles.color.neutral,
    fontSize: AppStyles.fontSize.verySmall,
    paddingLeft: moderateScale(0),
    fontWeight: '600',
    fontFamily: AppStyles.fontTypes.bold,
  },
});
