import { MovieDetails } from '@/infrastructure/interfaces/movie.interface'
import React from 'react'
import { Text, View } from 'react-native'

interface Props {
    movie?: MovieDetails
}

const MovieDescription = ({ movie }: Props) => {



    return (
        
           <View className='bg-black'>
                <View className='mx-8 mt-3'>
                    <View className='flex flex-row'>
                        <Text className='text-white'>{movie?.rating}</Text>
                        <Text className='text-white'> - {movie?.genres.join(', ')}</Text>
                    </View>
                    <View className='mt-3'>
                        <Text className='text-white mb-2'>History</Text>
                        <Text className='text-white'>{movie?.description}</Text>
                    </View>
                </View>

           </View>


            

    )
}

export default MovieDescription