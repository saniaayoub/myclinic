import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import DatePicker from 'react-native-date-picker';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import FormHalfPicker2 from '../../../components/Datedropdown';
import SearchBar from '../../../components/searchBar';
import moment from 'moment';
import {moderateScale} from 'react-native-size-matters';

const FollowUps = ({navigation}) => {
  const [dateInput, setDateInput] = useState('');
  const [showDate, setShowDate] = useState(false);
  const [Patients, setPatients] = useState(null);
  const minimumDate = moment().toDate();
  const api = useApi();

  const date = new Date();
  const formattedDate = `${date.getFullYear()}-${
    date.getMonth() + 1
  }-${date.getDate()}`;

  useEffect(() => {
    api
      .getAppointments({
        date: dateInput ? dateInput : formattedDate,
        timezone: 'Asia/Karachi',
      })
      .then(res => {
        console.log(res.data, 'data');
        setPatients(res.data.body.patientAppointments);
      })
      .catch(error => {
        console.log(error.response.data);
        api.sessionTimeOut(error);
      });
  }, [dateInput]);

  const RenderCard3 = ({Name, Age, Gender, Number}) => {
    return (
      <Layout>
        <View style={[styless.searchCard]}>
          <View>
            <View style={{flexDirection: 'row', marginTop: 10}}>
              <Text
                style={[
                  styles.H2,
                  {fontSize: AppStyles.fontSize.HSmall, width: '70%'},
                ]}>
                {Patients[0].Number.toString().substring(0, 3)}{' '}
                {Patients[0].Number.toString().substring(3, 6)}{' '}
                {Patients[0].Number.toString().substring(6, 10)}
              </Text>
              <View style={{width: '30%'}}>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignSelf: 'flex-end',
                      paddingRight: AppStyles.globalPads.onlyRight,
                      alignItems: 'center',
                    },
                  ]}>
                  <MaterialCommunityIcons
                    name="cash-multiple"
                    size={18}
                    color={AppStyles.color.bluePrimary}
                  />
                  <Text style={[styles.H2Blue, {paddingLeft: 2}]}>
                    {' '}
                    Rs. 12,500
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={[
                {flexDirection: 'row', marginTop: AppStyles.globalPads.all},
              ]}>
              <View style={[{width: '70%'}]}>
                <Text
                  style={[
                    styles.t1,
                    {
                      color: AppStyles.color.placeholder,
                      fontFamily: AppStyles.fontTypes.semiBold,
                    },
                  ]}>
                  Ijazullah Hashim Bangash
                </Text>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      paddingLeft: AppStyles.globalPads.onlyLeft,
                    },
                  ]}>
                  24,Female
                </Text>
              </View>
              <View
                style={[
                  {
                    width: '30%',

                    justifyContent: 'center',
                  },
                ]}>
                <View
                  style={[
                    {
                      alignSelf: 'flex-end',
                      paddingRight: AppStyles.globalPads.onlyRight,
                    },
                  ]}>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('PatientsHistory');
                    }}>
                    <AntDesign
                      name="arrowright"
                      size={20}
                      color={AppStyles.color.bluePrimary}
                    />
                  </TouchableOpacity>
                </View>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignSelf: 'flex-end',
                      paddingRight: AppStyles.globalPads.onlyRight,
                      alignItems: 'center',
                    },
                  ]}>
                  <MaterialCommunityIcons
                    name="cash-multiple"
                    size={18}
                    color={AppStyles.color.placeholder}
                  />
                  <Text
                    style={[
                      styles.t1,
                      {
                        fontSize: AppStyles.fontSize.normalSmall,
                        color: AppStyles.color.placeholder,
                        fontFamily: AppStyles.fontTypes.semiBold,
                        paddingLeft: 2,
                      },
                    ]}>
                    {' '}
                    Rs. 2,500
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Layout>
    );
  };

  const RenderCard2 = ({Name, Age, Gender, Number}) => {
    return (
      <View style={[styless.searchCard, {zIndex: -1}]}>
        <View>
          {/* <Text
            style={[
              styles.textSmall,
              {
                color: AppStyles.color.placeholder,
                paddingLeft: AppStyles.globalPads.onlyLeft,
              },
            ]}>
            18 Jan
          </Text> */}

          <View
            style={[
              {
                flexDirection: 'column',
                marginTop: AppStyles.globalPads.all,
              },
            ]}>
            <Text style={[styles.H2, {fontSize: AppStyles.fontSize.normal}]}>
              {Name}
            </Text>

            <View
              style={[
                {
                  justifyContent: 'center',
                },
              ]}>
              <View
                style={[
                  {
                    flexDirection: 'row',
                    paddingRight: AppStyles.globalPads.onlyRight,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  },
                ]}>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      paddingLeft: AppStyles.globalPads.onlyLeft,
                    },
                  ]}>
                  {Age} , {Gender}
                </Text>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      paddingLeft: AppStyles.globalPads.onlyLeft,
                    },
                  ]}>
                  {Number.toString().substring(0, 3)}{' '}
                  {Number.toString().substring(3, 6)}{' '}
                  {Number.toString().substring(6, 14)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginTop: 15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: AppStyles.globalPads.all,
          }}>
          <DatePicker
            modal
            minimumDate={minimumDate}
            mode={'date'}
            open={showDate}
            date={date}
            onConfirm={dateTime => {
              setShowDate(false);
              let formatedDate1 = moment(dateTime).format('YYYY-MM-DD');
              let formatedDate = moment(dateTime).format(
                'hh:mm a ddd, DD/MMM/YYYY',
              );

              // let formatedDate = moment(dateTime).format('MMM DD YYYY');
              console.log(formatedDate, 'formattedDate');
              setDateInput(formatedDate1);
              setDateVal(formatedDate);
            }}
            onCancel={() => {
              setShowDate(false);
            }}
          />
          <Text
            style={[
              styles.H2,
              {paddingLeft: 0, fontSize: AppStyles.fontSize.HSmall},
            ]}>
            {dateInput
              ? moment(dateInput).toDate().toDateString()
              : date.toDateString()}
          </Text>
          <View
            style={{
              backgroundColor: AppStyles.color.inputbg,
              padding: moderateScale(7),
              borderRadius: moderateScale(25),
              paddingHorizontal: AppStyles.globalPads.all,
            }}>
            <TouchableOpacity onPress={() => setShowDate(true)}>
              <Text
                style={{
                  fontFamily: AppStyles.fontTypes.semiBold,
                  color: AppStyles.color.bluePrimary,
                  fontSize: AppStyles.fontSize.normalSmall,
                }}>
                Set Date
              </Text>
            </TouchableOpacity>
          </View>
          {/* <FormHalfPicker2
            width={'100%'}
            required
            label={'Today'}
            //  align={'center'}
          /> */}
        </View>
        {/* <View style={{zIndex: -1}}> */}
        {/* <SearchBar clicked={clicked} setCLicked={setClicked} /> */}
        {/* </View> */}
        {Patients?.length ? (
          Patients?.map(e => {
            return (
              <RenderCard2
                Name={e?.patient?.patientName}
                Age={e?.patient?.age}
                Number={e?.patient?.cellNumber}
                Gender={e?.patient?.gender}
              />
            );
          })
        ) : (
          <Text
            style={{
              fontFamily: AppStyles.fontTypes.regular,
              textAlign: 'center',
              marginTop: 15,
              fontSize: AppStyles.fontSize.normalSmall,
            }}>
            No Appointments on this Date
          </Text>
        )}
      </ScrollView>
    </Layout>
  );
};

export default FollowUps;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    // borderWidth:1,
    alignSelf: 'center',
    // margin:25,
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    // borderBottomWidth:1,
    flexDirection: 'row',
    borderBottomEndRadius: 0,

    // borderColor:'#000'
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    width: wp(90),
    height: hp(18),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginVertical: 10,
  },
  searchCard: {
    width: wp(90),
    alignSelf: 'center',
    paddingBottom: 15,
    marginBottom: 15,
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(23),
    alignSelf: 'center',
    flexDirection: 'row',
  },
});
