import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import {AppStyles} from '../../../AppStyles';
import {windowWidth} from '../../../utils/Dimensions';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {groupAndCountServices} from '../../../utils/functions';

const AddFees = ({
  billItemsList,
  handler,
  isEditable = false,
  isMore = false,
}) => {
  const groupedServices = groupAndCountServices(billItemsList);
  // console.log(groupedServices, 'find');
  // setFeeTypes(groupedServices);
  return (
    <ScrollView
      horizontal={!isEditable && !isMore}
      showsHorizontalScrollIndicator={false}
      scrollToOverflowEnabled={true}
      overScrollMode="always"
      contentContainerStyle={{
        paddingRight: wp(3),
        alignSelf: isEditable ? 'flex-start' : 'flex-end',
      }}
      style={[{marginTop: moderateScale(15)}]}>
      <View
        style={{
          flexDirection: 'row',
          width: '93%',
          marginBottom: moderateScale(10),
          flexWrap: isEditable ? 'wrap' : 'nowrap',
          // marginHorizontal: moderateScale(15),
        }}>
        {groupedServices?.map((elem, i) => {
          return (
            <View key={i} style={[]}>
              <TouchableOpacity
                style={[
                  {
                    justifyContent: 'center',
                    alignContent: 'center',
                    alignItems: 'flex-end',
                    alignSelf: 'flex-end',
                    marginRight: moderateScale(5),
                  },
                ]}>
                <Pressable
                  style={{
                    borderRadius: 25,
                    backgroundColor: !isMore
                      ? AppStyles.color.bluePrimary3
                      : 'transparent',
                    borderWidth: isMore ? 1 : 0,
                    borderColor: isMore
                      ? AppStyles.color.neutral
                      : 'transparent',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: moderateScale(5),
                    paddingHorizontal: moderateScale(10),
                    marginLeft: windowWidth * 0.01,
                    marginBottom: moderateScale(5),
                  }}>
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: !isMore
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.textColor,
                        fontWeight: isMore ? 'normal' : '500',
                      },
                    ]}>
                    {' '}
                    {elem?.serviceName}
                  </Text>
                  <Text
                    style={[
                      styles.textSmall,
                      {
                        color: !isMore
                          ? AppStyles.color.bluePrimary
                          : AppStyles.color.textColor,
                        fontWeight: isMore ? 'normal' : '500',
                      },
                    ]}>
                    {' '}
                    ({elem?.serviceFees?.toLocaleString()}){' '}
                    {elem?.count > 1 ? `x${elem?.count}` : null}
                  </Text>
                  {isEditable && !isMore && (
                    <View
                      style={{
                        marginTop: moderateScale(2),
                        marginLeft: moderateScale(5),
                      }}>
                      <MaterialIcons
                        size={18}
                        name="cancel"
                        color={AppStyles.color.bluePrimary}
                      />
                    </View>
                  )}
                </Pressable>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default AddFees;

const styles = StyleSheet.create({});
