import { Movie } from '@/infrastructure/interfaces/movie.interface';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import MoviePoster from './MoviePoster';

interface Props {
    movies: Movie[];
}

const UpcomingMovies = ({movies}: Props) => {
  return (
    <View>
      <Text className='text-2xl font-bold text-white mt-6 ml-4'>Upcoming Movies</Text>
      <FlatList 
            data={movies}
            horizontal
            keyExtractor={(item)=>`${item.id}`}
            className='mt-6'
            renderItem={({item}) => (
                <MoviePoster id={item.id} poster={item.poster} smallPoster={true} title={item.title}/>
            )}/>
    </View>
  )
}

export default UpcomingMovies