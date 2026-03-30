import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import Custom Components 
import { ConnectionCard } from '../components/UI/ConnectionCard'; 
import { GradientButton } from '../components/UI/Buttons'; 

const ConnectionScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // 🔥 State initialized as null so nothing is selected by default unless loaded
  const [selectedType, setSelectedType] = useState<string | null>(null);

  // 1. Load saved selection on mount
  useEffect(() => {
    const loadSelection = async () => {
      try {
        const savedSelection = await AsyncStorage.getItem('user_connection_type');
        if (savedSelection) {
          setSelectedType(savedSelection);
        }
      } catch (e) {
        console.error("Failed to load connection selection", e);
      }
    };
    loadSelection();
  }, []);

  // 🔥 2. TOGGLE SELECTION HANDLER
  // If user clicks the same card, it unselects. If a new one, it selects it.
  const handleToggleSelection = async (type: string) => {
    const newSelection = selectedType === type ? null : type;
    setSelectedType(newSelection);

    try {
      if (newSelection) {
        await AsyncStorage.setItem('user_connection_type', newSelection);
      } else {
        await AsyncStorage.removeItem('user_connection_type');
      }
    } catch (e) {
      console.error("Failed to update selection", e);
    }
  };

  const handleNext = async () => {
    if (!selectedType) {
      // Optional: Add an error state here if you want to force selection
      return;
    }

    try {
      // Progress roadmap to step 3
      await AsyncStorage.setItem('travel_step_reached', '3');
      router.push('/GroupSelectionScreen'); 
    } catch (e) {
      console.error("Failed to save roadmap progress", e);
    }
  };

  return (
    <View className="flex-1 bg-[#09090b]">
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <View className="flex-1" style={{ paddingTop: insets.top }}>
        
        {/* HEADER */}
        <View className="flex-row items-center h-[60px] px-5 mb-2 shrink-0">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          
          <View className="flex-1 h-1 bg-[#1c1c1e] mx-[15px] rounded-sm">
            <View className="h-full bg-white rounded-sm w-[42%]" />
          </View>
          <Text className="text-[#a8a29e] text-[13px] font-semibold">03/07</Text>
        </View>

        <ScrollView 
          className="flex-1 px-5" 
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          
          <View className="my-5 mb-8">
            <Text className="text-white text-[28px] font-bold leading-9">
              What type of travel connection are you looking for?
            </Text>
          </View>

          {/* --- CARDS LAYOUT --- */}
          <View className="gap-y-4">
            {/* ROW 1: Group & Single */}
            <View className="flex-row justify-between">
              <ConnectionCard
                title="Group of Peoples"
                subtitle="4+ member"
                isSelected={selectedType === 'group'}
                onPress={() => handleToggleSelection('group')} 
                imageSource={require('./group.png')}
              />

              <ConnectionCard
                title="Single person"
                subtitle="Find one travel buddy"
                isSelected={selectedType === 'single'}
                onPress={() => handleToggleSelection('single')} 
                imageSource={require('./single.png')}
              />
            </View>

            {/* ROW 2: Two Person (Centered) */}
            <View className="items-center w-full">
                <ConnectionCard
                  title="Two person"
                  subtitle="Join an existing duo"
                  isSelected={selectedType === 'two'}
                  onPress={() => handleToggleSelection('two')} 
                  imageSource={require('./two.png')}
                />
            </View>
          </View>

        </ScrollView>

        {/* Footer Button */}
        <View 
          className="bg-black pt-2 px-5" 
          style={{ paddingBottom: insets.bottom + 20 }}
        >
          <GradientButton title="Next" onPress={handleNext} />
        </View>

      </View>
    </View>
  );
};

export default ConnectionScreen;