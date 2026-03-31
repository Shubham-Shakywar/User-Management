

import { View, Text, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native'
import React from 'react'
import { styles } from './styles';
import VerifiedBadge from '../../components/VerifiedBadge/VerifiedBadge';
import { useNavigation } from '@react-navigation/native';

const BabySittings = () => {
  const navigation = useNavigation()
  const Data = [
    { id: 1, name: 'Bessie Cooper', distance: '0,2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 2, name: 'Darrell Steward', distance: '0,3 km away', rating: 5.0, reviews: 10, rate: 30, liked: false, verified: false, avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 3, name: 'Kathryn Murphy', distance: '1,5 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { id: 4, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 5, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 6, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 7, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 8, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 9, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { id: 10, name: 'Courtney Henry', distance: '2 km away', rating: 5.0, reviews: 10, rate: 30, liked: true, verified: true, avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
  ];

  const onItemPress = () => {
    navigation.navigate('Profile')
  }
  return (

    <SafeAreaView style={[styles.safeArea]}>

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Babysitting</Text>
        <View style={{ width: 36 }} />
      </View>


      <TouchableOpacity style={styles.filterRow}>
        <Text style={styles.filterIcon}>⚙</Text>
        <Text style={styles.filterLabel}>Filters</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={[styles.listContent, { marginTop: 15 }]} showsVerticalScrollIndicator={false}>
        {Data.map(sitter => (
          <TouchableOpacity key={sitter.id} style={styles.card}
            onPress={onItemPress}
            activeOpacity={0.85}>

            <View style={styles.avatarWrap}>
              <Image source={{ uri: sitter.avatar }} style={styles.avatar} />
              {sitter?.verified && <VerifiedBadge />}
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.sitterName}>{sitter.name}</Text>
              <Text style={styles.sitterMeta}>📍 {sitter.distance}</Text>
              <View style={styles.ratingRow}>
                <Image source={require('../../assets/images/star.png')} style={styles.startImage} />
                <Text style={styles.ratingText}>{sitter.rating.toFixed(1)}</Text>
                <Text style={styles.reviewText}>  |  {sitter.reviews} reviews</Text>
              </View>
            </View>

            <View style={styles.cardRight}>
              <Text style={styles.price}>₹{sitter.rate}</Text>
              <Text style={styles.priceLabel}>per hour</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>

  )
}

export default BabySittings
