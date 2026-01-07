import { router } from 'expo-router'
import React from 'react'
import { Image, Pressable } from 'react-native'

interface Props { 
    id: number,
    title: string,
    poster: string,
    smallPoster?: boolean
}
const MoviePoster = ({id,poster,smallPoster=false}: Props) => {

  

  return (
    //@ts-ignore
    <Pressable className='active:opacity-90 px-2' onPress={() => router.push(`/movie/${id}`)}>
        <Image 
        source={{uri: poster}}
        className='shadow-lg rounded-2xl w-full h-full'
        style={{
            width: smallPoster ? 85 : 150, 
            height: smallPoster ? 130 : 250}}
        resizeMode='cover'
        />
        
    </Pressable>
  )
}

export default MoviePoster