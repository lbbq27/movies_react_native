import { Cast } from '@/infrastructure/interfaces/cast.interface';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import ActorCard from './ActorCard';

interface Props {
    cast: Cast[];
}

const MovieCast = ({cast}: Props) => {

  return (
    <View className='pt-5 mb-15 bg-black h-full'>
      <Text className='text-white px-5 text-lg ml-4 mb-3'>Actors</Text>

      <FlatList 
        data={cast}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (<ActorCard actor={item}/>)}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      
    </View>
   
  
)}

export default MovieCast