import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppStyles } from '../../../AppStyles'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'

const ClinicTimeCalendar = ({day,slotOne,slotTwo,slotThree,onPressSlotOne,onPressSlotTwo,onPressSlotThree}) => {
    return (
        <View>

            <View style={styles.dateView}>
                <View style={styles.dayView}>
                    <Text style={styles.date}>{day}</Text>
                </View>
                <View style={styles.timeView}>
                    
                    <View style={{flexDirection:'row',alignItems:'center',flexWrap:'wrap'}}>

                { slotOne?
                    
                <TouchableOpacity style={styles.timeButton} onPress={onPressSlotOne}>
                    <Text style={styles.slot}>{slotOne}</Text>
                </TouchableOpacity>
                    :null}

                { slotTwo?
                <TouchableOpacity style={styles.timeButton} onPress={onPressSlotTwo}>
                    <Text style={styles.slot}>{slotTwo}</Text> 
                </TouchableOpacity>
                    : null}

                    { slotThree?

                    <TouchableOpacity style={styles.timeButton} onPress={onPressSlotThree}>
                    <Text style={styles.slot}>{slotThree}</Text> 
                    </TouchableOpacity>
                    : null}
                    </View>
                </View>

            </View>
        </View>
    )
}

export default ClinicTimeCalendar

const styles = StyleSheet.create({


    date: {
        color: AppStyles.color.textColor,
        fontFamily: AppStyles.fontTypes.semiBold,
        fontSize: AppStyles.fontSize.normal,
    },

    dateView: {
        // paddingVertical: verticalScale(20),
        flexDirection: 'row',
        alignItems: 'center'
    },


    dayView: {
        width: '15%'

    },

    timeView: {
        width: '85%',
        paddingVertical:verticalScale(10),
        borderTopWidth:1,
        borderLeftWidth:1,
        borderBottomWidth:1,
        borderColor:AppStyles.color.greyoutline
    },

    slot:{
        fontFamily:AppStyles.fontTypes.regular,
        fontSize:AppStyles.fontSize.normalSmall, 
        color:'white',
        textAlign:'center',
      
    },


    timeButton:{
        backgroundColor:'#39B6D2',
        marginHorizontal:scale(5),
        paddingVertical:verticalScale(5),
        borderRadius:moderateScale(10),
        paddingHorizontal:scale(2),
        marginVertical:verticalScale(3),
        width:'40%'
    }

})