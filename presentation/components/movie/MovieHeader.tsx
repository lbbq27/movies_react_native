import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, Text, useWindowDimensions, View } from 'react-native';


interface Props {
    poster?: string,
    title?: string,
    originalTitle?: string
}

const MovieHeader = ({ poster, title, originalTitle }: Props) => {

    const { height: screenHeight } = useWindowDimensions();


    return (
        <>
        {/* Linaer gradient */}
        <LinearGradient colors={['rgba(0, 0, 0, 0.3)', 'transparent']} start= {[0, 0]} style={{ height: screenHeight * 0.7, position: 'absolute', width: '100%', zIndex: 1 }}/>

        {/* Back button */}
            <View className='absolute z-50 top-10 left-2'>
                <Pressable onPress={() => router.back()}>
                  <Ionicons name='arrow-back-outline' size={25} color='white'/>  
                </Pressable>
            </View>
            <View className='bg-black'>
                <View style={{ height: screenHeight * 0.7 }} className='shadow-xl shadow-white/20 ' >
                    <View className='flex-1 rounded-b-[25px] overflow-hidden'>
                        <Image source={{ uri: poster }} resizeMode='cover' className='flex-1' />
                    </View>
                </View>
                <View className='px-5'>
                    <Text className='text-3xl font-bold text-white mt-6 ml-4'>{originalTitle}</Text>
                </View>
            </View>
        </>
    )
}

export default MovieHeader