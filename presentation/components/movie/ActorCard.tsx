import { Cast } from '@/infrastructure/interfaces/cast.interface';
import React from 'react';
import { Image, Text, View } from 'react-native';


interface Props {
  actor: Cast;
}

const ActorCard = ({actor}: Props) => {
  return (
   
    <View className='mx-10 w-[60px]'>
      <Image source={{uri: actor.avatar}} className='w-[100px] h-[150px] rounded-2xl shadow' resizeMode='cover'/>

      <View>
        <Text numberOfLines={2} adjustsFontSizeToFit className='text-white '>{actor.name}</Text>
        <Text className='text-white'>{actor.character}</Text>
      </View>
    </View>

    
    
    
  )
}

export default ActorCard