import AnimeList from './component/animeList/page';

export default async function Home() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_ANIME}/top/anime?limit=10`);
  const anime = await response.json();
  return (
    <div>
      <h1 className="text-2xl p-3   bg-indigo-100 items-center text-center font-semibold text-black">paling populer</h1>
      <div className="grid md:grid-cols-5 sm:grid-cols-3 grid-cols-2 gap-4  bg-indigo-100">
        {anime.data.map((data: any) => {
          return (
            <div key={data.mal_id}>
              <AnimeList id={data.mal_id} title={data.title} images={data.images.webp.image_url} episodes={data.episodes} status={data.status} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
