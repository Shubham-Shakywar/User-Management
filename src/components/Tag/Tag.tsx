import { View, Text } from 'react-native'
import React from 'react'
import styles from './styles'

const Tag = ({ label }) => {
  return (
    <View style={styles.tag}>
       <Text style={styles.tagText}>{label}</Text>
     </View>
  )
}

export default Tag