import MainSlideShow from '@/presentation/components/movies/MainSlideShow';
import MovieHorizontalList from '@/presentation/components/movies/MovieHorizontalList';
import MoviesTopRated from '@/presentation/components/movies/MoviesTopRated';
import UpcomingMovies from '@/presentation/components/movies/UpcomingMovies';
import { useMovies } from '@/presentation/hooks/useMovies';
import { ActivityIndicator, ScrollView, StatusBar, Text, View } from 'react-native';



const HomeScreen = () => {

  const { nowPlayingQuery } = useMovies(); // we used this with the carrousel
  //<Text>{JSON.stringify(nowPlayingQuery.data)}</Text> ---> render the data of the query
  const { popularMoviesQuery } = useMovies();

  const { topRatedMoviesQuery } = useMovies();

  const { upcomingMoviesQuery } = useMovies();


  if (nowPlayingQuery.isLoading) return <ActivityIndicator color="purple" size={40} />


  return (
    <ScrollView>
      <View className='flex-1 bg-black pt-14'>
        <Text className='text-3xl font-bold text-white ml-4'>Movies App</Text>

        {/* Carousel */}
        <MainSlideShow movies={nowPlayingQuery.data ?? []} />
        {/* FlatList with Infinite Scroll */}
        <MovieHorizontalList movies={popularMoviesQuery.data?.pages.flat() ?? []} loadNextPage={()=>popularMoviesQuery.fetchNextPage()}/>
        {/* Top Rated with Infinite Scroll */}
        <MoviesTopRated movies={topRatedMoviesQuery.data?.pages.flat() ?? []} loadNextPage={()=>topRatedMoviesQuery.fetchNextPage()} />
        {/* Upcoming */}
        <UpcomingMovies movies={upcomingMoviesQuery.data ?? []} />

      </View>
      <StatusBar barStyle='light-content' />


    </ScrollView>
  )
}

export default HomeScreen