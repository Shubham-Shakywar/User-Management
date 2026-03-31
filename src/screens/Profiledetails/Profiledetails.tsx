import { View, Text, SafeAreaView, ScrollView, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import Tag from '../../components/Tag/Tag';
import ServiceTab from '../../components/ServiceTab/ServiceTab';
import AboutTab from '../../components/AboutTab/AboutTab';
import { C } from '../../theme/AppTheme';

const Profiledetails = () => {
  const navigation = useNavigation()
  const [tab, setTab] = useState('service');
  const [liked, setLiked] = useState(false);

  const onBack = () => {
    navigation.goBack()
  }

  return (
    <SafeAreaView style={styles.safeArea}>

      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[]}>

        <View style={styles.heroWrap}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80' }}
            style={styles.heroImage}
          />

          <TouchableOpacity style={[styles.heroBtn, styles.heroBtnLeft]} onPress={onBack}>
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.heroBtn, styles.heroBtnRight]} onPress={() => setLiked(l => !l)}>
            <Text style={[styles.heroBtnText, liked && { color: C.heart }]}>{liked ? '♥' : '♡'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profileBody}>

          <View style={styles.profileTopRow}>
            <View style={styles.profileAvatarWrap}>
              <Image
                source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
                style={styles.profileAvatar}
              />

            </View>

          </View>
          <View style={styles.profileNameRow}>

            <Text style={styles.profileName}>Bessie Cooper</Text>
            <TouchableOpacity style={styles.messageBtn}>
              <Text style={styles.messageBtnText}>Message</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.tagRow}>
            <Tag label="4+ years of experience" />
            <Tag label="0,2 km away" />
            <Tag label="Teacher Degree" />
          </View>


          <View style={styles.tabs}>
            {(['service', 'about', 'reviews']).map(t => (
              <TouchableOpacity key={t} style={styles.tabItem} onPress={() => setTab(t)}>
                <Text style={[styles.tabLabel, tab === t && styles.tabLabelActive]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
                {tab === t && <View style={styles.tabUnderline} />}
              </TouchableOpacity>
            ))}
          </View>


          {tab === 'service' && <ServiceTab />}
          {tab === 'about' && <AboutTab />}
          {tab === 'reviews' && (
            <View style={{ padding: 16 }}>
              <Text style={styles.sectionTitle}>Reviews</Text>
              <Text style={styles.mutedBody}>No reviews shown in mockup.</Text>
            </View>
          )}
        </View>
      </ScrollView>


      <View style={styles.ctaWrap}>
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>Book Me</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profiledetails