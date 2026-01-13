import MovieCast from '@/presentation/components/movie/MovieCast';
import MovieDescription from '@/presentation/components/movie/MovieDescription';
import MovieHeader from '@/presentation/components/movie/MovieHeader';
import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';




const MovieScreen = () => {

  const { id } = useLocalSearchParams();

  const { movieQuery, castQuery } = useMovie(+id);

  if (movieQuery.isLoading) return (
    <View className='flex-1 items-center justify-center bg-black'>
      <ActivityIndicator color="gray" size={40} />
    </View>
  )



  return (
    <ScrollView>

      <MovieHeader poster={movieQuery.data?.poster} originalTitle={movieQuery.data?.originalTitle} title={movieQuery.data?.title} />
      
      <MovieDescription movie={movieQuery.data} />

      <MovieCast cast={castQuery.data??[]} />
      


    </ScrollView>
  )
}

export default MovieScreen