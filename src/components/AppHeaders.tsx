import { View, Text } from 'react-native'
import React from 'react'
import styles from './styles'
import Ionicons from 'react-native-vector-icons/Ionicons';
const AppHeaders = () => {
  return (
    <View style={styles.container}>
     <Ionicons name="home" size={30} color="#900" />
      <Ionicons name="settings-outline" size={24} color="blue" />
    </View>
  )
}

export default AppHeaders