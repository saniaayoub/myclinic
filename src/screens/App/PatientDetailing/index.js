import {Layout, Text} from '@ui-kitten/components';
import React from 'react';
import {Alert, TouchableOpacity, View} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../../AppStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../../../GlobalStyles';
import {moderateScale} from 'react-native-size-matters';
import { formatMobileNumber } from '../../../utils/numFormatter';

const Patients = [
  {
    tokenNo: 1,
    Name: 'Maria Hashim Bangash',
    Age: '25 ',
    Gender: 'Male',
    Number: 3324894789,
  },
  {
    tokenNo: 3,
    Name: 'ALi Khan',
    Age: '25 ',
    Gender: 'Male',
    Number: 3324894789,
  },
  {
    tokenNo: 4,
    Name: 'ALi Khan',
    Age: '25 ',
    Gender: 'Male',
    Number: 3324894789,
  },
  {
    tokenNo: 5,
    Name: 'ALi Khan',
    Age: '25 ',
    Gender: 'Male',
    Number: 3324894789,
  },
  {
    tokenNo: 2,
    Name: 'ALi Khan',
    Age: '25 ',
    Gender: 'Male',
    Number: 3324894789,
  },
];

const RenderCard4 = () => {
  return (
    <Layout>
      <View style={{width: wp(90)}}>
        <View style={[{flexDirection: 'row', width: '100%', marginBottom: 10}]}>
          <Text
            style={[
              styles.t1,
              {
                fontFamily: AppStyles.fontTypes.semiBold,
                color: AppStyles.color.placeholder,
                alignSelf: 'flex-start',
              },
            ]}>
            11 Aug 2022
          </Text>
          <Text
            style={[
              styles.textSmall,
              {
                color: AppStyles.color.placeholder,
                textAlign: 'right',
                marginLeft: wp(44),
              },
            ]}>
            156 Days Ago
          </Text>
        </View>
        <View style={{flexDirection: 'row', minWidth: '100%'}}>
          <View
            style={{
              borderWidth: 1,
              borderColor: AppStyles.color.greyoutline,
              borderRadius: 3,
              padding: 10,
              marginLeft: AppStyles.globalPads.all,
            }}>
            <MaterialIcons
              name="payments"
              size={22}
              color={AppStyles.color.bluePrimary}
            />
          </View>
          <Text style={[styles.H2]}>Visit # 03</Text>
          <Text
            style={[
              styles.H2,
              {color: AppStyles.color.bluePrimary, marginLeft: wp(32)},
            ]}>
            Rs .800
          </Text>
        </View>
      </View>
    </Layout>
  );
};
const RenderCard3 = ({view, setView, data}) => {
  // console.log(data, 'data');
  return (
    <Layout style={{flex: 1}}>
      <View
        style={[
          styles.summaryCard,
          {
            minHeight: 0,
            paddingBottom: moderateScale(10),
            flexDirection: 'column',
          },
        ]}>
        <View style={[{flexDirection: 'row'}]}>
          <View
            style={[
              {
                width: '55%',

                marginTop: moderateScale(10),
              },
            ]}>
            <Text style={[styles.H2, {fontSize: AppStyles.fontSize.HSmall}]}>
              {data?.patientName}
            </Text>

            {view && (
              <>
                <Text
                  style={[
                    styles.t1,
                    {
                      fontFamily: AppStyles.fontTypes.semiBold,
                      marginTop: AppStyles.globalPads.all,
                    },
                  ]}>
                  Visit # {data?.totalVisits}
                </Text>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      marginLeft: AppStyles.globalPads.onlyLeft,
                    },
                  ]}>
                  Last Visited 12/May/2023
                </Text>
              </>
            )}
          </View>
          <View
            style={[
              {
                width: '40%',
                marginTop: moderateScale(10),
                marginRight: moderateScale(15),
              },
            ]}>
            <View
              style={[
                {
                  flexDirection: 'row',
                  alignSelf: 'flex-end',
                  alignItems: 'center',
                },
              ]}>
              <MaterialCommunityIcons
                name={'cash-multiple'}
                size={moderateScale(24)}
                color={AppStyles.color.bluePrimary}
              />
              <Text
                style={[
                  styles.H2Blue,
                  {paddingLeft: 0, fontSize: AppStyles.fontSize.normal},
                ]}>
                {' '}
                Rs. {data?.netAmount?.toLocaleString()}
              </Text>
            </View>
            <Text
              style={[
                styles.textSmall,
                {
                  color: AppStyles.color.placeholder,
                  alignSelf: 'flex-end',
                  fontSize: AppStyles.fontSize.normal,
                  marginTop: Platform.OS === 'ios' ? null : moderateScale(5),
                },
              ]}>
              {data?.age} , {data?.gender?.substring(0, 1).toUpperCase()}
              {data?.gender?.substring(1, data?.gender?.length)}
            </Text>
            {view && (
              <>
                <View
                  style={[
                    {
                      alignSelf: 'flex-end',
                      marginTop: 30,
                      paddingRight: AppStyles.globalPads.onlyRight,
                    },
                  ]}>
                  <TouchableOpacity>
                    <AntDesign
                      name="arrowright"
                      size={moderateScale(24)}
                      color={AppStyles.color.bluePrimary}
                    />
                  </TouchableOpacity>
                </View>
                <Text
                  style={[
                    styles.textSmall,
                    {
                      color: AppStyles.color.placeholder,
                      alignSelf: 'flex-end',
                      paddingRight: AppStyles.globalPads.onlyRight,
                    },
                  ]}>
                  257 Days Ago
                </Text>
              </>
            )}
          </View>
        </View>
        {/* <View
          style={[
            {justifyContent: 'center', alignSelf: 'center', marginTop: '5%'},
          ]}>
          <TouchableOpacity
            style={[{justifyContent: 'center'}]}
            onPress={() => {
              setView(!view);
            }}>
            <Text
              style={
                ([styles.H2Blue],
                {
                  color: AppStyles.color.bluePrimary,
                  alignSelf: 'center',
                })
              }>
              {view ? 'Hide details' : 'View Details'}
            </Text>
          </TouchableOpacity>
        </View> */}
      </View>
    </Layout>
  );
};
const RenderCard2 = () => {
  return (
    <Layout>
      <View style={[styles.searchCard]}>
        <View>
          <View style={{flexDirection: 'row', marginTop: 10}}>
            <Text style={[styles.H2, {width: '70%'}]}>
            {formatMobileNumber(Patients[0].Number)}
              {/* {Patients[0].Number.toString().substring(0, 3)}{' '}
              {Patients[0].Number.toString().substring(3, 6)}{' '}
              {Patients[0].Number.toString().substring(6, 10)} */}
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
                <FontAwesome
                  name="money"
                  size={18}
                  color={AppStyles.color.bluePrimary}
                />
                <Text style={[styles.H2Blue, {paddingLeft: 0}]}>
                  {' '}
                  Rs. 12,500
                </Text>
              </View>
            </View>
          </View>
          {Patients.map(P => {
            return (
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
                <View style={[{width: '30%'}]}>
                  <View
                    style={[
                      {
                        alignSelf: 'flex-end',
                        paddingRight: AppStyles.globalPads.onlyRight,
                      },
                    ]}>
                    <TouchableOpacity>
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
                    <FontAwesome
                      name="money"
                      size={18}
                      color={AppStyles.color.placeholder}
                    />
                    <Text
                      style={[
                        styles.t1,
                        {
                          color: AppStyles.color.placeholder,
                          fontFamily: AppStyles.fontTypes.semiBold,
                          paddingLeft: 0,
                        },
                      ]}>
                      {' '}
                      Rs. 2,500
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </Layout>
  );
};

const RenderCard1 = () => {
  return (
    <Layout>
      <View style={[styles.cardMain]}>
        <View style={styles.card}>
          <View style={[styles.cardin1]}>
            <Text style={styles.H2}>
              {Patients[0].Number.toString().substring(0, 3)}{' '}
              {Patients[0].Number.toString().substring(3, 6)}{' '}
              {Patients[0].Number.toString().substring(6, 10)}
            </Text>
            <Text style={[styles.t1, {color: AppStyles.color.placeholder}]}>
              {Patients[0].Name}
            </Text>
          </View>
          <View>
            <Text
              style={[
                styles.t1,
                {color: AppStyles.color.placeholder, alignSelf: 'flex-end'},
              ]}>
              1 Patient
            </Text>
          </View>
        </View>
        <View
          style={{
            borderBottomWidth: 1,
            borderColor: AppStyles.color.greyoutline,
            margin: 30,
            marginTop: 0,
            marginBottom: 0,
          }}></View>
        <View
          style={[
            {justifyContent: 'center', height: '30%', alignSelf: 'center'},
          ]}>
          <TouchableOpacity
            style={[{justifyContent: 'center'}]}
            onPress={() => Alert.alert('JEU')}>
            <Text
              style={
                ([styles.textSmall],
                {
                  color: AppStyles.color.bluePrimary,
                  alignSelf: 'center',
                  fontWeight: '500',
                  justifyContent: 'center',
                })
              }>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Layout>
  );
};
export {RenderCard1, RenderCard2, RenderCard3, RenderCard4};
