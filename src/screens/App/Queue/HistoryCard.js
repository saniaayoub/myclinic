import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {setFlag} from '../../../redux/actions';
import PatientCard from './PatientCard';

const HistoryCard = ({data, role}) => {
  const {navigate} = useNavigation();
  const dispatch = useDispatch();

  const handlerHistory = elem => {
    console.log(elem, 'history');
    dispatch(setFlag(true));
    navigate('currentPatient', {
      data: elem?.item,
    });
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(e, i) => i.toString()}
      renderItem={(elem, rowMap) => (
        <PatientCard data={elem} handler={handlerHistory} isHistory={true} />
      )}
    />
  );
};
export default HistoryCard;

const styless = StyleSheet.create({});
