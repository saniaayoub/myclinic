import {useState} from 'react';
import {Alert} from 'react-native';
import {useApi} from '.';

export const validation = ({
  response,
  onResCode500,
  onResCode200,
  onResCode422,
  onResCode401,
  onResCode402,
  onResCode403,
  // onResCode422,
  onResCode404,
  onResCode409,
}) => {
  // const api =useApi()

  if (response?.headers?.code === 500) {
    // Alert.alert(response?.headers?.msg)
    onResCode500();
  } else if (response?.headers?.code === 200) {
    onResCode200();
    // return response
  } else if (response?.headers?.code === 422) {
    onResCode422();
  } else if (response?.headers?.code === 401) {
    // api?.sessionTimeOut(response)
    onResCode401();
  } else if (response?.headers?.code === 402) {
    onResCode402();
  } else if (response?.headers?.code === 403) {
    onResCode403();
  } else if (response?.headers?.code === 404) {
    onResCode404();
  } else if (response?.headers?.code === 409) {
    onResCode409();
  } else {
    console.log('Validation: No matching code found for response:', JSON.stringify(response));
    // Fallback: if response has no headers.code but we are here, maybe it's a success?
    // But better to let the caller handle it or see the log.
  }

  // else{
  //     Alert.alert(response?.headers?.code?.msg)
  // }
};
