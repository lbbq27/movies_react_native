import { Movie } from '@/infrastructure/interfaces/movie.interface';
import React, { useEffect, useRef } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import MoviePoster from './MoviePoster';

interface Props {
    movies: Movie[];
    loadNextPage?: () => void
}
const MoviesTopRated = ({movies, loadNextPage}: Props) => {

  //---------Infinity Scroll----------
  
    useEffect(() => {
      setTimeout(() => {
        isLoading.current = false; //hide the page and call the next page
      },200)
    },[movies])  
  
  
    const isLoading = useRef(false);
    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (isLoading.current) return;
  
        const {contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
        const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;
  
        if (!isEndReached) return;
        isLoading.current = true;  //show the page
        
        loadNextPage && loadNextPage();
  
        
      };
      //--------------------------------------
  return (
    <View>
      <Text className='text-2xl font-bold text-white mt-6 ml-4'>Top Rated Movies</Text>
      <FlatList 
            data={movies}
            horizontal
            keyExtractor={(item,i)=>`${item.id}-${i}`}
            className='mt-6'
            renderItem={({item}) => (
                <MoviePoster id={item.id} poster={item.poster} smallPoster={true} title={item.title}/>
            )}
            onScroll={onScroll}
            />
    </View>
  )
}

export default MoviesTopRated