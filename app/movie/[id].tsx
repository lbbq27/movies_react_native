import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';




const MovieScreen = () => {

    const {id} = useLocalSearchParams();

    const {movieQuery} = useMovie(+id);

    if(movieQuery.isLoading) return (
        <View className='flex-1 items-center justify-center bg-black'>
            <ActivityIndicator color="gray" size={40} />
        </View>
    ) 
    


  return (
    <ScrollView>
      <Text>{movieQuery.data?.title}</Text>
    </ScrollView>
  )
}

export default MovieScreen