import { View, Text } from 'react-native'
import React from 'react'
import styles from './styles'
import Tag from '../Tag/Tag'

const AboutTab = () => {
  return (
    <View style={styles.tabContent}>
       <Text style={styles.sectionTitle}>About me</Text>
   
       <View style={styles.aboutRow}>
         <Text style={styles.aboutIcon}>📅</Text>
         <Text style={styles.aboutText}>12 Sep 1992</Text>
       </View>
       <View style={styles.aboutRow}>
         <Text style={styles.aboutIcon}>♀</Text>
         <Text style={styles.aboutText}>Female</Text>
       </View>
   
       <Text style={styles.bio}>
         I've been caring for babies for over 4 years and have plenty of experience
         with little ones. Since I work from home, I'm available throughout the day,
         making it easy for me to support your family's needs. If you have any
         questions, feel free to reach out! 🙂
       </Text>
   
       <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Caregiver skills</Text>
       <View style={styles.tagRow}>
         <Tag label="Conflict Resolution" />
         <Tag label="Homework Assistance" />
         <Tag label="First Aid and CPR Training" />
       </View>
   
       <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Location</Text>
       <Text style={styles.locationText}>NY, Kellogg Rd New Hartford, 44</Text>
       <Text style={styles.locationSub}>📍 0,2 km away</Text>
     </View>
  )
}

export default AboutTab