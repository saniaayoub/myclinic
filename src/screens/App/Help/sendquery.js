import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import FormInput from '../../../components/form';
import FormRemarks from '../../../components/formRemarks';
import PhoneNumInput from '../../../components/phoneinput/index1';
// import { useApi } from '../../api';

const SendQuery = ({navigation, route}) => {
  const api = useApi();
  const {number} = useSelector(state => state.auth);

  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState(null);
  const [subject, setSubject] = useState(null);

  const hide = index => {
    let temp = [...selected];
    if (selected.includes(index)) {
      temp = temp.filter(elem => elem != index);
    }
    setSelected([...temp]);
  };

  const show = index => {
    setSelected([...selected, index]);
  };

  const submit = () => {
    console.log({
      subject: subject,
      message: message,
    })
    api
      .submitQuery({
        subject: subject,
        message: message,
      })
      .then(res => {
        console.log(res?.data,'res')
        navigation?.goBack()
      })
      .catch(error => {
        console.log(error,'error')
        api.sessionTimeOut(error);
      });
  };

  const SubCard = ({title, text, onPress}) => {
    return (
      <Layout>
        <View
          style={[
            styless.cardMain,
            {
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}>
          <View
            style={{
              flexDirection: 'row',
              minWidth: '100%',
              alignSelf: 'center',
            }}>
            <View style={styless.circle}>
              <MaterialCommunityIcons
                name="note-edit-outline"
                size={30}
                color={AppStyles.color.bluePrimary}
              />
            </View>
            <View
              style={[
                {
                  width: '75%',
                  margin: AppStyles.globalPads.all,
                  marginLeft: 0,
                  marginRight: 0,
                  justifyContent: 'center',
                },
              ]}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                {title}
              </Text>
              <Text
                style={[
                  {
                    paddingLeft: AppStyles.globalPads.onlyLeft,
                    color: AppStyles.color.textColor,
                    fontSize: AppStyles.fontSize.normalSmall,
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                {text}
              </Text>
            </View>

            <TouchableOpacity onPress={onPress}>
              <View
                style={[
                  {marginLeft: -hp(4), justifyContent: 'center', flex: 1},
                ]}>
                <AntDesign
                  name={'arrowright'}
                  size={22}
                  color={AppStyles.color.bluePrimary}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Layout>
    );
  };

  const Faqs = ({title, text, index}) => {
    return (
      <Layout>
        <View
          style={[
            styless.cardMain,
            {
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}>
          <View
            style={{
              flexDirection: 'column',
              padding: AppStyles.globalPads.all,
              width: '100%',
            }}>
            <View
              style={[
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                },
              ]}>
              <Text
                style={[
                  styles.t1,
                  {paddingLeft: 0, fontFamily: AppStyles.fontTypes.bold},
                ]}>
                {title}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  selected.includes(index) ? hide(index) : show(index);
                }}>
                <View style={[{justifyContent: 'center'}]}>
                  <MaterialIcons
                    name={
                      selected.includes(index)
                        ? 'keyboard-arrow-down'
                        : 'keyboard-arrow-right'
                    }
                    size={25}
                    color={AppStyles.color.placeholder}
                  />
                </View>
              </TouchableOpacity>
            </View>

            {selected.includes(index) ? (
              <Text
                style={[
                  styles.textSmall,
                  {color: AppStyles.color.placeholder},
                ]}>
                {text}
              </Text>
            ) : null}
          </View>
        </View>
      </Layout>
    );
  };
  return (
    <Layout style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(5)}}>
        <View style={{width: '90%', marginVertical: hp(2)}}>
          <Text
            style={[
              styles.H2,
              {
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            Send us a Message
          </Text>
        </View>

        <PhoneNumInput
          // placeholderText="xxx xxx xxxx"
          required
          keyboardType={'numeric'}
          labelValue={`+92${number}`}
          initialValue={number ? `+92${number}` : null}
          disableFlag={number ? true : false}
          label="Cell Number"
        />

        <FormInput
          width={'100%'}
          placeholderText={'Enter Subject'}
          required={true}
          labelValue={subject}
          onChangeText={phone => {
            setSubject(phone);
          }}
          label="Subject"
          
        />
        <FormRemarks
          placeholderText={'Enter your query'}
          height={hp(15)}
          onChangeText={phone => {
            setMessage(phone);
          }}
          labelValue={message}
          width={'90%'}
          align={'center'}
          label={'Message'}
          required={true}
          alignSelf={'center'}
        />
      </ScrollView>
      <View style={{position: 'absolute', bottom: hp(2), width: '100%'}}>
        <CustomButton
          textColor={AppStyles.color.white}
          //   color={AppStyles.color.white}
          title={'Submit'}
          marginB={20}
          Width={'88%'}
          align={'center'}
          marginT={hp(5)}
          Height={50}
          onPress={() => {
            submit();
          }}
          fontSize={AppStyles.fontSize.normalSmall}
        />
      </View>
    </Layout>
  );
};

export default SendQuery;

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
    // flexBasis:'row',
    width: '70%',
    height: '50%',

    // borderWidth:1
  },
  cardMain: {
    width: wp(90),
    // minHeight: hp(12),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: 15,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
  },
  summaryCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(25),
    alignSelf: 'center',
    flexDirection: 'row',
  },
  square: {
    borderWidth: 1,
    borderColor: AppStyles.color.greyoutline,
    borderRadius: 3,
    padding: 4,
    margin: AppStyles.globalPads.all,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    alignSelf: 'center',
  },
  circle: {
    borderRadius: 60 / 2,
    backgroundColor: AppStyles.color.bluePrimary3,
    padding: 3,
    margin: AppStyles.globalPads.all,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    alignSelf: 'center',
  },
});
