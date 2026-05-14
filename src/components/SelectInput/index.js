import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { IndexPath, Layout, Select, SelectItem } from '@ui-kitten/components';
import styles from '../../GlobalStyles';
import { AppStyles } from '../../AppStyles';
export const SelectSimpleUsageShowcase = (): React.ReactElement => {

  const [selectedIndex, setSelectedIndex] =useState()

  return (
    <Layout
      style={[styles.container,{padding:AppStyles.globalPads.all}]}
      level='1'
    >
      <Select
    //   style={styles.input}
        selectedIndex={selectedIndex}
        onSelect={index => setSelectedIndex(index)}
      >
        <SelectItem  title='Option 1' />
        <SelectItem title='Option 2' />
        <SelectItem title='Option 3' />
      </Select>
    </Layout>
  );
};

