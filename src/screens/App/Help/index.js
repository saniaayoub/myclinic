import {useIsFocused} from '@react-navigation/native';
import {Layout, Text} from '@ui-kitten/components';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {moderateScale} from 'react-native-size-matters';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useDispatch} from 'react-redux';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';
import {useApi} from '../../../api';

const Help = ({navigation, route}) => {
  const isFocused = useIsFocused();
  const api = useApi();
  const dispatch = useDispatch();

  useEffect(() => {}, []);
  const [selected, setSelected] = useState([]);
  const [faqs, setFaqs] = useState([]);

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

  useEffect(() => {
    // getFaqs();
  }, []);

  const SubCard = ({title, text, onPress}) => {
    return (
      <Layout>
        <View style={[styless.cardMain, styless.center]}>
          <View style={styless.heading1}>
            <View style={styless.circle}>
              <MaterialCommunityIcons
                name="note-edit-outline"
                size={moderateScale(25)}
                color={AppStyles.color.bluePrimary}
              />
            </View>
            <View style={styless.desView}>
              <Text
                style={[
                  styles.H2,
                  {
                    fontFamily: AppStyles.fontTypes.bold,
                  },
                ]}>
                {title}
              </Text>
              <Text style={styless.description}>{text}</Text>
            </View>

            <TouchableOpacity onPress={onPress}>
              <View
                style={[
                  {marginLeft: -hp(4), justifyContent: 'center', flex: 1},
                ]}>
                <AntDesign
                  name={'arrowright'}
                  size={moderateScale(25)}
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
        <View style={[styless.cardMain, styless.center]}>
          <View style={styles.container}>
            <View style={styless.heading}>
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
        <SubCard
          title={'Submit a Query'}
          text={"Didn't find answers?"}
          onPress={() => {
            navigation.navigate('SendQuery');
          }}
        />

        {/* <View style={{width: '90%', marginVertical: hp(2)}}>
          <Text
            style={[
              styles.H2,
              {
                fontFamily: AppStyles.fontTypes.bold,
              },
            ]}>
            Frequently Asked Questions
          </Text>
        </View>

        {[1, 2, 3].map((e, i) => {
          return (
            <Faqs
              key={i}
              title={'Section Title'}
              text={
                'Lorem ipsum dolor sit amet consectetur. Cursus nisl purus tempor sapien est. Integer sed viverra pellentesque orci erat viverra hendrerit duis cursus. '
              }
              index={i}
            />
          );
        })} */}
      </ScrollView>
    </Layout>
  );
};

export default Help;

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
    width: wp(90),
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
    borderRadius: moderateScale(60 / 2),
    backgroundColor: AppStyles.color.bluePrimary3,
    padding: 3,
    margin: AppStyles.globalPads.all,
    width: moderateScale(60),
    height: moderateScale(60),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
    alignSelf: 'center',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flexDirection: 'column',
    padding: AppStyles.globalPads.all,
    width: '100%',
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heading1: {
    flexDirection: 'row',
    minWidth: '100%',
    alignSelf: 'center',
  },
  description: {
    paddingLeft: AppStyles.globalPads.onlyLeft,
    color: AppStyles.color.textColor,
    fontSize: AppStyles.fontSize.normalSmall,
    fontFamily: AppStyles.fontTypes.bold,
  },
  desView: {
    width: '75%',
    margin: AppStyles.globalPads.all,
    marginLeft: 0,
    marginRight: 0,
    justifyContent: 'center',
  },
});
