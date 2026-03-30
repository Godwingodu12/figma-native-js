import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Dimensions, 
  ImageSourcePropType,
  StatusBar 
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage'; // 🔥 Added import

// 👇 1. IMPORT YOUR CUSTOM BUTTON COMPONENT
import { GradientButton } from '../components/UI/Buttons'; 

// --- Types ---
interface GroupCardProps {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
  isSelected: boolean;
  onPress: () => void;
}

// --- Card Component (NativeWind Style) ---
const GroupCard = ({ title, subtitle, imageSource, isSelected, onPress }: GroupCardProps) => {
  const { width } = Dimensions.get('window');
  // Calculate width: (Screen - Padding 40 - Gap 12) / 2
  const cardWidth = (width - 52) / 2; 

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={{ width: cardWidth, height: cardWidth * 1.3 }}
      className={`rounded-[24px] p-4 items-center justify-center mb-4 shadow-sm ${
        isSelected ? 'bg-white' : 'bg-[#1c1c1e]'
      }`}
    >
      <Image 
        source={imageSource} 
        className="w-20 h-20 mb-4"
        resizeMode="contain" 
      />
      
      <Text className={`text-[16px] font-bold mb-1 text-center ${
        isSelected ? 'text-black' : 'text-white'
      }`}>
        {title}
      </Text>
      
      <Text className={`text-[11px] text-center leading-4 ${
        isSelected ? 'text-[#666]' : 'text-[#888]'
      }`}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
};

// --- Main Screen ---
export default function GroupSelectionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // 🔥 Changed to null to support unselecting
  const [selected, setSelected] = useState<string | null>(null);

  // 🔥 1. LOAD SAVED SELECTION ON MOUNT
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const saved = await AsyncStorage.getItem('user_group_kind');
        if (saved) setSelected(saved);
      } catch (error) {
        console.error("Failed to load group selection", error);
      }
    };
    loadSavedData();
  }, []);

  // 🔥 2. TOGGLE SELECTION & SAVE
  const handleToggle = async (type: string) => {
    // If the same card is clicked, unselect it. Otherwise, select the new one.
    const newValue = selected === type ? null : type;
    setSelected(newValue);

    try {
      if (newValue) {
        await AsyncStorage.setItem('user_group_kind', newValue);
      } else {
        await AsyncStorage.removeItem('user_group_kind');
      }
    } catch (error) {
      console.error("Failed to save group selection", error);
    }
  };

  const handleNext = async () => {
    if (!selected) return; // Prevent next step if nothing is selected

    try {
      // 🔥 Update Roadmap to Step 4
      await AsyncStorage.setItem('travel_step_reached', '4');
      router.push('/TravelStyleScreen');
    } catch (error) {
      console.error("Failed to save progress", error);
    }
  };

  return (
    <View className="flex-1 bg-[#09090b]" style={{ paddingTop: insets.top }}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View className="flex-row items-center h-[60px] px-5">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        
        {/* Progress Bar (Updated to Step 4 to match flow) */}
        <View className="flex-1 h-1 bg-[#1c1c1e] mx-4 rounded-full">
          <View className="h-full bg-white w-[56%] rounded-full" />
        </View>
        <Text className="text-[#a8a29e] text-[13px] font-semibold">04/07</Text>
      </View>

      {/* CONTENT */}
      <ScrollView 
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-white text-[28px] font-bold my-6 leading-tight">
          What kind of group?
        </Text>

        {/* GRID LAYOUT */}
        <View className="flex-row flex-wrap justify-center gap-3">
          
          <GroupCard 
            title="Boys only"
            subtitle="This group include only boys"
            isSelected={selected === 'boys'}
            onPress={() => handleToggle('boys')}
            imageSource={require('../assets/boys.png')} 
          />

          <GroupCard 
            title="Girls only"
            subtitle="This group include only girls"
            isSelected={selected === 'girls'}
            onPress={() => handleToggle('girls')}
            imageSource={require('../assets/girls.png')} 
          />

          <GroupCard 
            title="Boys & Girls"
            subtitle="This is a mixed group"
            isSelected={selected === 'mixed'}
            onPress={() => handleToggle('mixed')}
            imageSource={require('../assets/mixed.png')} 
          />

        </View>
      </ScrollView>

      {/* FOOTER BUTTON */}
      {/* 👇 2. Using GradientButton component here */}
      <View className="bg-black pt-2 pb-5 px-5 absolute bottom-0 left-0 right-0">
         <GradientButton title="Next" onPress={handleNext} />
      </View>

    </View>
  );
}