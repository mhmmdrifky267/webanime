import Image from "next/image";
import Link from "next/link";

const AnimeList = ({title,images,episodes,status,id} :any)=>{
  return(
    <div  id="card">
      <div className=" text-black bg-amber-50 rounded-4xl items-center text-center justify-center h-auto mt-4 shadow-xl">
      <Link href={`/${id}`}>
        <Image src={images} alt="" width={300} height={300} priority  className="p-3 rounded-4xl "/>
        <h3 className="font-bold md:text-xl  text-md ">{title}</h3>
        <h4>jumlah episode : {episodes}</h4>
        <h4>status :{status}</h4>
      </Link>
      </div>
    </div>
  )
}

export default AnimeList;