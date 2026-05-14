import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import { AppStyles } from '../../../AppStyles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
const Card = ({iconName,activity,onPress}) => { 


    const myList = [
        { id: 1, name: 'Send Next', image: 'calendar'},
        { id: 2, name: 'Diagnois', image: 'a'},
        { id: 3, name: 'Prescribe', image: require('../../../assets/images/Appointment.png') },
        { id: 4, name: 'Follow Up', image: require('../../../assets/images/Appointment.png') },
        { id: 5, name: 'Follow Up', image: require('../../../assets/images/Appointment.png') },
        { id: 6, name: 'Follow Up', image: require('../../../assets/images/Appointment.png') },



    ]

    return (
        <View>

            <FlatList
                data={myList}
                horizontal
                keyExtractor={item => item.id.toString()}
                style={styles.flatlist}
                renderItem={({ item }) =>


                    <TouchableOpacity  style={styles.cardView}>
                        <View
            style={{
              alignItems: 'center',
              borderRadius: 60 / 2,
              width: 60,
              height: 60,
              backgroundColor: AppStyles.color.bluePrimary3,
              justifyContent: 'center',
              marginVertical: 15,
            }}>
            <MaterialCommunityIcons
              name={'calendar'}
              size={30}
              color={AppStyles.color.bluePrimary}
            />
          </View>
                        <Text style={styles.name}>{item.name}</Text>
                    </TouchableOpacity>

                }
            />

        </View>
    )
}

export default Card

const styles = StyleSheet.create({
    cardView: {
        borderWidth: 1,
        marginHorizontal: scale(7),
        borderColor: '#DCDEE6',
        alignItems: 'center',
        paddingVertical: verticalScale(10),
        paddingHorizontal: scale(12),
        borderRadius: moderateScale(10)
    },
    name: {
        fontFamily: AppStyles.fontTypes.regular,
        fontSize: AppStyles.fontSize.normalSmall,
        color:'#6B6F80'
    }
})