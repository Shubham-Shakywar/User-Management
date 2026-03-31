import { View, Text } from 'react-native'
import React from 'react'
import Tag from '../Tag/Tag'
import styles from './styles'

const ServiceTab = () => {
  return (
  <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Services</Text>
      <View style={styles.serviceCard}>
        <View style={styles.serviceCardHeader}>
          <View style={styles.radioSelected} />
          <View style={styles.serviceIconBg}>
            <Text style={{ fontSize: 15 }}>📅</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.serviceCardTitle}>Babysitting</Text>
            <Text style={styles.serviceCardSub}>At your home</Text>
          </View>
          <Text style={styles.chevron}>∧</Text>
        </View>
  
        <View style={styles.serviceRateRow}>
          <Text style={styles.serviceRateLabel}>General rate</Text>
          <Text style={styles.serviceRateValue}>$ 50 / hour</Text>
        </View>
  
        <Text style={styles.ageSectionLabel}>Ages of Babies:</Text>
        <View style={styles.tagRow}>
          <Tag label="Baby (0–12 mos)" />
          <Tag label="Toddler (1–3 yrs.)" />
        </View>
      </View>
    </View>
  )
}

export default ServiceTab