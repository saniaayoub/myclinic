import {Layout} from '@ui-kitten/components';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  widthPercentageToDP as hp,
  heightPercentageToDP as wp,
} from 'react-native-responsive-screen';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppStyles} from '../../../AppStyles';
import styles from '../../../GlobalStyles';

const CurrentPatient = ({navigation, route}) => {
  // console.log('here', route.params);
  const RenderCard3 = () => {
    return (
      <Layout>
        <View style={[styless.summaryCard]}>
          <View style={[{width: '60%', marginTop: 10}]}>
            <Text style={[styles.H2]}>Jahanzaib Hashim Bangash</Text>
          </View>
          <View style={[{width: '40%', marginTop: 10}]}>
            <View
              style={[
                {
                  flexDirection: 'row',
                  alignSelf: 'flex-end',
                  paddingRight: AppStyles.globalPads.onlyRight,
                  alignItems: 'center',
                },
              ]}>
              <MaterialIcons
                name="payments"
                size={18}
                color={AppStyles.color.bluePrimary}
              />
              <Text style={[styles.H2Blue, {paddingLeft: 0}]}> Rs. 12,500</Text>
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
              24 , Female
            </Text>
          </View>
        </View>
      </Layout>
    );
  };
  return (
    <Layout style={{flex: 1}}>
      <ScrollView contentContainerStyle={styles.container}>
        <RenderCard3 />
        {/* {session?.isActive ? (
        <Text style={[styles.t1]}>No Active Session</Text>
      ) : data ? (
        <Text style={[styles.t1]}>Waitig on PA to send next patient</Text>
      ) : (
        <View style={[styles.tok1, {marginTop: -12}]}>
          <Text
            style={[
              styles.t1,
              {
                color: AppStyles.color.placeholder,
                marginLeft: 0,
                fontSize: 18,
              },
            ]}>
            Current Patient
          </Text>
          <Text style={[styles.H2, {marginLeft: 0}]}></Text>
          <Text
            style={[
              styles.t1,
              {
                color: AppStyles.color.placeholder,
                marginLeft: 0,
                fontSize: 18,
              },
            ]}>
            58 years, male
          </Text>
        </View>
      )} */}
      </ScrollView>
    </Layout>
  );
};

export default CurrentPatient;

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
    minHeight: hp(14),
    borderColor: AppStyles.color.greyoutline,
    borderRadius: AppStyles.borderRadius.main,
    borderWidth: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 25,
    marginVertical: 15,
  },
  searchCard: {
    width: wp(90),
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    minHeight: hp(20),
    alignSelf: 'center',
    paddingBottom: 20,
  },
  summaryCard: {
    width: '90%',
    borderRadius: AppStyles.borderRadius.main,
    borderColor: AppStyles.color.greyoutline,
    borderWidth: 1,
    // minHeight: hp(23),
    paddingBottom: 15,
    marginVertical: 20,
    alignSelf: 'center',
    flexDirection: 'row',
  },
});
