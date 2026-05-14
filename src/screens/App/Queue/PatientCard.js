import moment from 'moment';
import React, {useRef, useState} from 'react';
import {StyleSheet, Text, TouchableWithoutFeedback, View} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import ActionRBSheet from './ActionRBSheet';
import AddFees from './AddFees';

const PatientCard = ({
  data,
  isHistory,
  deleteHandler,
  handler,
  nextHandler,
  editHandler,
}) => {
  const ActionRBSheetRef = useRef();
  const [moreLess, setMoreLess] = useState(false);
  const [actionVisible, setActionVisible] = useState(false);

  const token =
    data?.item?.tokenNumber < 9
      ? `0${data?.item?.tokenNumber}`
      : data?.item?.tokenNumber;
  const Phone = `0${data?.item?.cellNumber
    ?.toString()
    .substring(3, 6)} ${data?.item?.cellNumber
    ?.toString()
    .substring(6, 9)} ${data?.item?.cellNumber?.toString().substring(9, 13)}`;

  return (
    <>
      <TouchableWithoutFeedback
        onPress={() => {
          isHistory ? handler(data) : ActionRBSheetRef.current.open();
        }}
        onLongPress={() => !isHistory && setActionVisible(true)}>
        <View style={[styless.card]}>
          {!isHistory && (
            <View style={[styles.row, {width: '100%', paddingHorizontal: 0}]}>
              <Text
                style={[
                  styles.textSmall,
                  {
                    color: AppStyles.color.bluePrimary,
                    fontSize: AppStyles.fontSize.normalSmall,
                  },
                ]}>
                Token # {token}
              </Text>
              <View style={[styless.amount]}>
                <MaterialCommunityIcons
                  name="cash-multiple"
                  size={moderateScale(20)}
                  color={AppStyles.color.bluePrimary}
                />
                <Text
                  style={[
                    styles.H2Blue,
                    {fontSize: AppStyles.fontSize.normal},
                  ]}>
                  Rs. {data?.item?.netAmount?.toLocaleString()}
                </Text>
              </View>
            </View>
          )}

          <View style={styless.basicInfo}>
            <View style={styless.name}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.HSmall,
                    paddingLeft: moderateScale(0),
                    lineHeight: moderateScale(25),
                  },
                ]}>
                {data?.item?.patientName}
              </Text>
            </View>
            <View style={styless.status}>
              <View>
                <Text
                  style={[
                    styles.H2,
                    {
                      fontSize: AppStyles.fontSize.normal,
                      color: data?.item?.isAppointment
                        ? AppStyles.color.greenColor
                        : data?.item?.isFollowupPatient
                        ? AppStyles.color.purpleAppointment
                        : AppStyles.color.greenOutline,
                    },
                  ]}>
                  {data?.item?.isAppointment
                    ? 'Appointment'
                    : data?.item?.isWalkInPatient
                    ? 'Walk In Patient'
                    : 'Follow Up'}
                </Text>
              </View>
            </View>
          </View>
          {(isHistory || moreLess) && (
            <>
              <View style={styless.otherInfo}>
                <Text
                  style={[
                    styles.H2,
                    {
                      fontSize: AppStyles.fontSize.normal,
                      paddingLeft: moderateScale(0),
                    },
                  ]}>
                  {Phone}
                </Text>
                <Text
                  style={[
                    styles.normal,
                    {fontSize: AppStyles.fontSize.normal},
                  ]}>
                  {`${data?.item?.age}, ${
                    data?.item?.gender?.charAt(0).toUpperCase() +
                    data?.item?.gender?.slice(1)
                  }`}
                </Text>
              </View>
              {isHistory && (
                <View
                  style={[
                    styless.otherInfo,
                    {marginVertical: moderateScale(5)},
                  ]}>
                  <Text
                    style={[
                      styless.otherInfoOne,
                      {fontSize: AppStyles.fontSize.normalSmall},
                    ]}>
                    Last Visited{' '}
                    {moment(data?.lastVisit)?.format('DD MMM YYYY')}
                  </Text>
                  <Text
                    style={[
                      styless.otherInfoTwo,
                      {fontSize: AppStyles.fontSize.normalSmall},
                    ]}>
                    {moment(data?.lastVisit)?.fromNow()}
                  </Text>
                </View>
              )}
            </>
          )}
          {moreLess && data?.item?.appointmentStartDateTime && (
            <>
              <View style={styless.otherInfo}>
                <Text
                  style={[
                    styles.normal,
                    styless.otherInfoOne,
                    {marginLeft: moderateScale(0)},
                  ]}>
                  Appointment Time
                </Text>
                {data?.item?.appointmentStartDateTime ? (
                  <Text
                    style={[
                      styless.otherInfoTwo,
                      styles.H2,
                      {
                        fontSize: AppStyles.fontSize.normal,
                      },
                    ]}>
                    {moment(data?.item?.appointmentStartDateTime).format(
                      'hh:mm A',
                    )}
                  </Text>
                ) : null}
              </View>
            </>
          )}
          {data?.item?.balanceAmount > 0 && (
            <View style={styless.otherInfo}>
              <Text
                style={[
                  styles.normal,
                  styless.otherInfoOne,
                  {
                    marginLeft: moderateScale(0),
                    fontSize: AppStyles.fontSize.normalSmall,
                  },
                ]}>
                Previous Dues
              </Text>

              <Text
                style={[
                  styless.otherInfoTwo,
                  styles.H2,
                  {
                    fontSize: AppStyles.fontSize.normalSmall,
                    color: AppStyles.color.danger,
                  },
                ]}>
                Rs. {Number(data.item.balanceAmount)?.toLocaleString()}
              </Text>
            </View>
          )}

          {moreLess && (
            <View>
              <AddFees billItemsList={data?.item?.patientOPDDetail} />
            </View>
          )}

          {!isHistory && (
            <View style={styless.togglerWrapper}>
              <Text
                style={[styless.moreLessText, styles.H2Blue]}
                onPress={() => setMoreLess(!moreLess)}>
                {`View ${moreLess ? 'Less' : 'More'}`}
              </Text>
            </View>
          )}
        </View>
      </TouchableWithoutFeedback>

      {/* <ActionBar
        data={data}
        modalVisible={actionVisible}
        setModalVisible={setActionVisible}
        editHandler={editHandler}
        deleteHandler={deleteHandler}
        nextHandler={nextHandler}
      /> */}
      <ActionRBSheet
        data={data}
        ActionRBSheetRef={ActionRBSheetRef}
        actionVisible={actionVisible}
        editHandler={editHandler}
        deleteHandler={deleteHandler}
        nextHandler={nextHandler}
      />
    </>
  );
};

export default PatientCard;

const styless = StyleSheet.create({
  card: {
    // minHeight: '15%',
    width: widthPercentageToDP(90),
    display: 'flex',
    alignSelf: 'center',
    paddingVertical: moderateScale(5),
    paddingHorizontal: moderateScale(12),
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    borderRadius: AppStyles.borderRadius.main,
    backgroundColor: AppStyles.color.white,
    marginVertical: moderateScale(5),
  },

  basicInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
  },
  name: {
    width: '50%',
    marginTop: moderateScale(5),
    alignItems: 'flex-start',
  },
  status: {
    width: '50%',
    alignItems: 'flex-end',
  },
  amount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
  },
  otherInfo: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otherInfoOne: {
    width: '60%',
    textAlign: 'left',
  },
  otherInfoTwo: {
    width: '40%',
    textAlign: 'right',
  },
  togglerWrapper: {
    alignItems: 'center',
  },
  moreLessText: {
    textDecorationLine: 'underline',
    textDecorationColor: AppStyles.color.bluePrimary,
  },
});
