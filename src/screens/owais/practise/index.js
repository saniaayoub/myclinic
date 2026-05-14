import {View, TouchableOpacity, Image, Text} from 'react-native';
import {useState} from 'react';
import styles from './practise-styles';
import invoice from '../../../assets/images/invoice.png';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Practise = () => {
  const images = [
    {id: 1, img: require('../../../assets/images/invoice.png'), bg: '#8FAEFC'},
    {
      id: 2,
      img: require('../../../assets/images/appointment-schedule.png'),
      bg: '#82E6B6',
    },
    {
      id: 3,
      img: require('../../../assets/images/stats-card.png'),
      bg: '#84D6E8',
    },
  ];
  const [indicator, setIndicator] = useState(1);

  return (
    <View
      style={(styles['main-page'], {backgroundColor: images[indicator]?.bg})}>
      <View style={styles['wrapper']}>
        {images?.map((_, indx) => (
          // console.log(indx),
          <TouchableOpacity
            key={indx}
            style={
              ([styles.socket],
              {...(indx === indicator && {backgroundColor: 'red'})})
            }
            onPress={() => {
              setIndicator(indx);
            }}
          />
        ))}
      </View>

      <View>
        <Image source={images[indicator]?.img} />
      </View>

      <View style={styles['action-box']}>
        <View>
          <Text style={styles['heading']}>Invoice</Text>
          <Text style={styles['description']}>
            Lorem ipsum dolor sit amet consectetur. Id ac sed egestas.
          </Text>
        </View>
        <View>
          {indicator >= 1 && <Text>Skip</Text>}
          {indicator < images?.length && (
            <TouchableOpacity
              style={styles.roundedbtn}
              onPress={() => {
                if (indicator > 0) setIndicator(prev => prev - 1);
              }}>
              <Text>{'>'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default Practise;
