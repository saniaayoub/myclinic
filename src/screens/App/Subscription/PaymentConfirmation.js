import {Layout, Radio, Text} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';
import CustomButton from '../../../components/Button';
import WebViewThatOpensLinksInNavigator from '../../../components/WebView';
import {setLoader} from '../../../redux/actions';
const PaymentConfirmation = ({navigation, route}) => {
  const [isSelected, setIsSelected] = useState([
    {
      id: 1,
      name: 'Cash',
      selected: false,
    },
    {
      id: 2,
      name: 'Credit/Debit Card',
      selected: false,
    },
    {
      id: 3,
      name: 'Jazz Cash',
      selected: false,
    },
    {
      id: 4,
      name: 'Easypaisa',
      selected: false,
    },
  ]);
  const [url, setUrl] = useState(null);

  const api = useApi();
  const dispatch = useDispatch();

  const onRadioBtnClick = item => {
    let updatedState = isSelected.map(isSelectedItem =>
      isSelectedItem.id === item.id
        ? {...isSelectedItem, selected: true}
        : {...isSelectedItem, selected: false},
    );
    setIsSelected(updatedState);
    // setGender(item.name);
    console.log(item.name);
  };

  useEffect(() => {
    console.log(route.params.data);
  }, []);

  const buySubscription = ({p}) => {
    dispatch(setLoader(true));
    console.log(
      {
        PackageId: route?.params?.data?.packageID,
        PaymentMode: p,
      },
      'abcbcnc',
    );
    console.log(p);
    api
      .addSubscription({
        PackageId: route?.params?.data?.packageID,
        PaymentMode: p,
      })
      .then(res => {
        console.log(res, 'smssss');
        if (p === 'Cash') {
          navigation.goBack();
        } else {
          setUrl(res.data.body.formUrl);
        }
      })
      .catch(err => {
        if (err?.response?.status === 409) {
          navigation.navigate('Subscription', {
            data: p,
            package: route?.params?.data,
          });
        }

        api.sessionTimeOut(err);
        console.log(err.response, 'nnnnn');
      })
      .finally(() => {
        dispatch(setLoader(false));
      });
  };

  const PaymentCard = ({text, Icon, selected, onPress}) => {
    return (
      <Layout style={{flex: 1}}>
        <View
          style={[styless.cardMain, {flexDirection: 'column', width: '90%'}]}>
          <View
            style={{
              width: '100%',
              alignItems: 'center',
              flexDirection: 'row',
            }}>
            <View
              style={{
                flexDirection: 'row',
                width: '90%',
                alignSelf: 'center',
              }}>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: AppStyles.color.greyoutline,
                  borderRadius: 3,
                  padding: 4,
                  width: moderateScale(60),
                  height: moderateScale(50),
                  margin: AppStyles.globalPads.all,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 0,
                }}>
                <Icon />
              </View>
              <View
                style={[
                  {
                    justifyContent: 'center',
                  },
                ]}>
                <Text
                  style={[styles.H1, {fontSize: AppStyles.fontSize.normal}]}>
                  {text}
                </Text>
              </View>
            </View>
            {/* {isSelected.map((item, i) => (
              <View style={s.radio}>
                <RadioButton
                  onPress={() => onRadioBtnClick(item)}
                  selected={item.selected}
                  key={item.id}>
                  {item.name}
                </RadioButton>
              </View>
            ))} */}
            <View style={{justifyContent: 'center', marginRight: 15}}>
              <Radio
                // text={`Checked: ${radio}`}
                checked={selected}
                onChange={onPress}
              />
            </View>
          </View>
          {selected ? (
            <CustomButton
              title={'Submit'}
              marginB={20}
              Width={'90%'}
              align={'center'}
              marginT={hp(1)}
              // Height={'24%'}
              onPress={() => {
                buySubscription(
                  text === 'Cash'
                    ? {p: text}
                    : text === 'Jazz Cash'
                    ? {p: 'JazzCash'}
                    : {p: 'Card'},
                );
              }}
              fontSize={AppStyles.fontSize.normalSmall}
            />
          ) : null}
        </View>
      </Layout>
    );
  };

  return (
    <>
      {url ? (
        <WebViewThatOpensLinksInNavigator
          url={url}
          setUrl={setUrl}
          navigation={navigation}
        />
      ) : (
        <Layout style={{flex: 1}}>
          <ScrollView>
            {/* <SubsCard/> */}
            <PaymentCard
              text={'Cash'}
              Icon={() => {
                return (
                  <MaterialCommunityIcons
                    name={'cash-multiple'}
                    color={AppStyles.color.bluePrimary}
                    size={moderateScale(25)}
                  />
                );
              }}
              selected={isSelected[0]?.selected}
              onPress={() => onRadioBtnClick(isSelected[0])}
            />
            <PaymentCard
              text={'Credit/Debit Card'}
              Icon={() => {
                return (
                  <MaterialCommunityIcons
                    name={'credit-card'}
                    color={AppStyles.color.bluePrimary}
                    size={moderateScale(25)}
                  />
                );
              }}
              selected={isSelected[1]?.selected}
              onPress={() => onRadioBtnClick(isSelected[1])}
            />
            <PaymentCard
              text={'Jazz Cash'}
              Icon={() => {
                return (
                  <MaterialCommunityIcons
                    name={'credit-card'}
                    color={AppStyles.color.bluePrimary}
                    size={moderateScale(25)}
                  />
                );
              }}
              selected={isSelected[2]?.selected}
              onPress={() => onRadioBtnClick(isSelected[2])}
            />
            {/* <PaymentCard
            text={'Easypaisa'}
            Icon={() => {
              return (
                <Image
                  source={require('../../assets/images/Easypaisa.png')}
                  resizeMode="contain"
                  style={{width: 60, height: 40}}
                />
              );
            }}
            selected={isSelected[3]?.selected}
            onPress={() => onRadioBtnClick(isSelected[3])}
          /> */}
          </ScrollView>
        </Layout>
      )}
    </>
  );
};

export default PaymentConfirmation;

const styless = StyleSheet.create({
  card: {
    height: '60%',
    width: wp(90),
    alignSelf: 'center',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    flexDirection: 'row',
    borderBottomEndRadius: 0,
  },
  cardin1: {
    width: '70%',
    height: '50%',
  },
  cardMain: {
    flexDirection: 'row',
    flex: 1,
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
});
