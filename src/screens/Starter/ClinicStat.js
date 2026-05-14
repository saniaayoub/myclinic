import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import { AppStyles } from '../../AppStyles'
import Feather from 'react-native-vector-icons/Feather'
import Icon from '../Hannan/Component/Icon'
import { useNavigation } from '@react-navigation/native'

const ClinicStats = () => {
    const navigation= useNavigation()
    return (
        <View style={styles.mainView}>
            <StatusBar
                animated={true}
                backgroundColor='#84D6E8'
            />

            <View>


                <Image source={require('../../assets/images/third.png')} style={{
                    width: '80%',
                    resizeMode: 'contain',
                    alignSelf: 'center',
                    marginTop: verticalScale(10),

                }}
                />
            </View>


            <View style={{ justifyContent: 'center', }}>
                <Image source={require('../../assets/images/clinic.png')} style={{
                    height: '60%',
                    resizeMode: 'contain',
                    alignSelf: 'center',
                    marginTop: verticalScale(10),
                    // backgroundColor:'red'
                }}
                />
            </View>

            <View style={styles.lastView}>

                <Text style={styles.firstText}>Clinic Stats</Text>
                <Text style={styles.secondText}>Take the first step on your journey to better mental health. Get Started today! Get Started today!</Text>


                <View style={styles.skipview}>
                    <Text style={styles.skipText} onPress={()=>navigation.navigate('Login')}>Skip</Text>


                    <Feather name={'chevron-right'} size={moderateScale(15)} color={AppStyles.color.bluePrimary} style={styles.iconStyle}  onPress={()=>navigation.navigate('Login')}/>

                </View>

              
            </View>

        </View>
    )
}

export default ClinicStats

const styles = StyleSheet.create({

    mainView: {
        flex: 1,
        backgroundColor: '#84D6E8',
        // justifyContent: 'space-between'
    },
    lastView: {
        backgroundColor: 'white',
        marginHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        marginVertical: verticalScale(20),
        borderRadius: moderateScale(20),
        paddingHorizontal: scale(20)
    },
    firstText: {
        color: '#3E414C',
        fontFamily: AppStyles.fontTypes.bold,
        fontSize: AppStyles.fontSize.content,
        textAlign: 'center'
    },
    secondText: {
        textAlign: 'center',
        color: '#3E414C',
        fontFamily: AppStyles.fontTypes.semiBold,
        fontSize: AppStyles.fontSize.normal,
        marginVertical: verticalScale(10),
    },

    skipview: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop:verticalScale(20),
        marginBottom:verticalScale(5)
    },

    skipText: {
        color: '#6B6F80',
        fontFamily: AppStyles.fontTypes.semiBold,
        fontSize: AppStyles.fontSize.normal
    },
    iconStyle: {
        backgroundColor: AppStyles.color.bluePrimary3,
        padding: moderateScale(10),
        borderRadius: moderateScale(100),
    }


})