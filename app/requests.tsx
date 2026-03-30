import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Image, 
  FlatList, 
  StatusBar 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Extended mock data for more "request people"
const REQUESTS_DATA = [
  { id: '1', name: 'Sangeeth', username: '@san_geeth', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '2', name: 'Sangeeth', username: '@san_geeth', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
  { id: '3', name: 'Meenakshi', username: '@meenu_shi', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: '4', name: 'Joyal K Francis', username: '@joKfrancis', image: 'https://randomuser.me/api/portraits/men/62.jpg' },
  { id: '5', name: 'Ajeesh P', username: '@ajee_sh_P', image: 'https://randomuser.me/api/portraits/men/11.jpg' },
  { id: '6', name: 'Ammu', username: '@amm_v', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { id: '7', name: 'Anudev Basker', username: '@anu_basker', image: 'https://randomuser.me/api/portraits/men/86.jpg' },
  { id: '8', name: 'Vismaya', username: '@vismaya_v', image: 'https://randomuser.me/api/portraits/women/22.jpg' },
  { id: '9', name: 'Rahul Nair', username: '@rahul_nair', image: 'https://randomuser.me/api/portraits/men/29.jpg' },
];

export default function RequestsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [profilePicUri, setProfilePicUri] = useState<string | null>(null);

  useEffect(() => {
    const loadProfilePic = async () => {
      try {
        const savedPhotos = await AsyncStorage.getItem('userPhotos');
        if (savedPhotos) {
          const photos = JSON.parse(savedPhotos);
          if (photos.length > 0) setProfilePicUri(photos[0]);
        }
      } catch (error) {
        console.log("Error loading photo", error);
      }
    };
    loadProfilePic();
  }, []);

  const renderItem = ({ item }: { item: typeof REQUESTS_DATA[0] }) => (
    <View className="flex-row items-center justify-between px-6 py-4">
      <View className="flex-row items-center flex-1">
        <View className="w-14 h-14 rounded-full bg-[#27272a] overflow-hidden items-center justify-center border border-zinc-900">
          <Image source={{ uri: item.image }} className="w-full h-full" />
        </View>
        <View className="ml-4">
          <Text className="text-white text-[17px] font-bold">{item.name}</Text>
          <Text className="text-zinc-500 text-sm mt-0.5">{item.username}</Text>
        </View>
      </View>

      <TouchableOpacity className="rounded-full overflow-hidden">
        <LinearGradient
          colors={['#937cf5', '#a855f7', '#8b5cf6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="px-8 py-2.5 items-center justify-center"
        >
          <Text className="text-white font-bold text-sm">Accept</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-[#09090b]">
      <StatusBar barStyle="light-content" />
      
      <View style={{ paddingTop: insets.top + 10 }} className="px-5 flex-row justify-between items-center mb-6">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Ionicons name="chevron-back" size={28} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => router.push('/ProfileDetailsScreen')}
          className="w-10 h-10 rounded-full overflow-hidden border border-zinc-800 bg-zinc-900 justify-center items-center"
        >
          {profilePicUri ? (
            <Image source={{ uri: profilePicUri }} className="w-full h-full" />
          ) : (
            <Ionicons name="person" size={20} color="#71717a" />
          )}
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center self-center bg-[#131313] rounded-full p-1 mb-8">
        <TouchableOpacity onPress={() => router.back()} className="px-6 py-2 rounded-full">
          <Text className="text-zinc-400 font-semibold text-sm">New connection</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center px-6 py-2 rounded-full bg-[#3b414d]">
          <Text className="text-white font-semibold text-sm mr-2">Requests</Text>
          <View className="bg-[#ef4444] w-5 h-5 rounded-full items-center justify-center">
             <Text className="text-white text-[11px] font-bold">2</Text>
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        data={REQUESTS_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />

      {/* RESTORED BOTTOM NAVIGATION BAR */}
      <View 
        className="absolute bottom-6 left-6 right-6 flex-row justify-between items-center h-[72px] bg-[#1c1c1e] rounded-[36px] px-8 shadow-2xl shadow-black/50"
        style={{ marginBottom: insets.bottom > 0 ? 0 : 10 }}
      >
        <TouchableOpacity className="p-2"><Ionicons name="home-outline" size={24} color="#71717a" /></TouchableOpacity>
        <TouchableOpacity className="p-2"><Ionicons name="search-outline" size={24} color="#71717a" /></TouchableOpacity>
        <TouchableOpacity><MaterialCommunityIcons name="molecule" size={30} color="white" /></TouchableOpacity>
        <TouchableOpacity className="p-2"><Ionicons name="ticket-outline" size={24} color="#71717a" /></TouchableOpacity>
        <TouchableOpacity className="p-2"><Ionicons name="earth-outline" size={24} color="#71717a" /></TouchableOpacity>
      </View>
    </View>
  );
}