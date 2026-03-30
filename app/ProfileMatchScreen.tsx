import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function ProfileMatchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  
  const [userPhotos, setUserPhotos] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const matchPercentage = 80;

  // 1. Load Photos
  useEffect(() => {
    const loadData = async () => {
      try {
        const photos = await AsyncStorage.getItem('userPhotos');
        if (photos) {
          const parsedPhotos = JSON.parse(photos);
          setUserPhotos(parsedPhotos);
        }
      } catch (e) { console.error(e); }
    };
    loadData();
  }, []);

  // 2. FIXED: PHOTO CHANGING ANIMATION
  useEffect(() => {
    if (userPhotos.length > 1) {
      const interval = setInterval(() => {
        const nextIndex = (currentIndex + 1) % userPhotos.length;
        setCurrentIndex(nextIndex);
        
        // Ensure the list scrolls to the next image
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }, 4000); // Change image every 4 seconds

      return () => clearInterval(interval); // Cleanup
    }
  }, [userPhotos, currentIndex]);

  return (
    <View className="flex-1 bg-[#09090b]">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* SLIDING HEADER SECTION */}
      <View className="absolute top-0 left-0 right-0 h-[52%]">
        <FlatList
          ref={flatListRef}
          data={userPhotos.length > 0 ? userPhotos : ['https://via.placeholder.com/600']}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => `photo-${index}`}
          onScrollToIndexFailed={() => {}} // Prevents crash on layout delay
          renderItem={({ item }) => (
            <View style={{ width, height: '100%' }}>
              <Image source={{ uri: item }} className="w-full h-full" resizeMode="cover" />
            </View>
          )}
        />
        <LinearGradient
          colors={['transparent', 'rgba(9,9,11,0.4)', '#09090b']}
          className="absolute bottom-0 left-0 right-0 h-60"
        />
      </View>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: insets.top + 10 }} className="px-5 flex-row justify-between items-center z-[100]">
          <TouchableOpacity onPress={() => router.back()} className="w-11 h-11 rounded-full bg-white/20 items-center justify-center">
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity className="w-11 h-11 rounded-full bg-white/20 items-center justify-center">
            <Ionicons name="ellipsis-vertical" size={22} color="white" />
          </TouchableOpacity>
        </View>

        <View style={{ height: height * 0.33 }} />

        <View className="px-6">
          <View className="w-20 h-20 rounded-full border-[3px] border-[#09090b] overflow-hidden -mt-10 mb-5 bg-[#18181b] z-50">
             <Image source={{ uri: userPhotos[0] || 'https://via.placeholder.com/150' }} className="w-full h-full" />
          </View>

          <Text className="text-white text-[38px] font-bold tracking-tight">Emma Raducanu</Text>
          <Text className="text-zinc-500 text-lg mt-0 mb-8 font-medium">@emma_raducanu</Text>

          {/* BADGES - SMOOTH PILL SHAPE */}
          <View className="flex-row flex-wrap gap-2 mb-10">
            {['28 years', 'Kollam', 'BTech', 'Architect'].map((label, idx) => (
              <View key={idx} className="flex-row items-center bg-[#101010] px-5 py-2.5 rounded-full border border-zinc-900/30">
                <MaterialCommunityIcons name="hexagon-outline" size={14} color="#52525b" />
                <Text className="text-zinc-400 ml-2 font-medium text-[14px]">{label}</Text>
              </View>
            ))}
            <View className="w-12 h-10 items-center justify-center bg-[#101010] rounded-full border border-zinc-900/30">
               <MaterialCommunityIcons name="hexagon-outline" size={16} color="#52525b" />
            </View>
          </View>

          {/* GALLERY PREVIEW */}
          <View className="flex-row gap-4 mb-14">
            {userPhotos.slice(1, 3).map((uri, index) => (
              <Image key={index} source={{ uri }} className="w-[105px] h-[140px] rounded-[45px]" />
            ))}
          </View>

          {/* MATCH SLIDER - EXACT COLORS */}
          <View className="mb-24">
            <View className="flex-row justify-between items-baseline mb-5">
               <View className="flex-row items-baseline">
                 <Text className="text-white text-5xl font-bold tracking-tighter">{matchPercentage}%</Text>
                 <Text className="text-zinc-500 text-base ml-3 mb-2 font-medium">Profile match</Text>
               </View>
               <Text className="text-zinc-500 text-[11px] font-bold uppercase tracking-[2px]">MAX</Text>
            </View>
            
            <View className="h-12 bg-[#0a0a0a] rounded-full flex-row items-center px-1.5 relative border border-zinc-900/40 overflow-hidden">
              <View 
                style={{ width: `${matchPercentage}%`, height: '100%', backgroundColor: 'rgba(255,255,255,0.12)', position: 'absolute', left: 0 }} 
              />
              <View style={{ width: `${matchPercentage}%` }} className="flex-row justify-end items-center z-10">
                <View className="w-9 h-9 rounded-full bg-white shadow-2xl shadow-white/80" />
              </View>
              <View className="absolute right-7">
                <Feather name="sun" size={20} color="#3f3f46" />
              </View>
            </View>
          </View>
        </View>
        <View className="h-44" />
      </ScrollView>

      {/* FOOTER */}
      <View style={{ paddingBottom: insets.bottom + 15 }} className="px-6 flex-row gap-4 absolute bottom-0 left-0 right-0 py-5 bg-[#09090b]">
        <TouchableOpacity className="flex-1 h-16 rounded-full border border-zinc-800 items-center justify-center">
          <Text className="text-white text-lg font-bold">Next</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-1 h-16 rounded-full overflow-hidden">
          <LinearGradient
            colors={['#937cf5', '#a855f7', '#8b5cf6']}
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }}
            className="w-full h-full items-center justify-center"
          >
            <Text className="text-white text-lg font-bold">Connect</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}