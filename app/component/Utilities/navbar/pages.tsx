import Link from "next/link"
const Navbar =()=>{
  return(
    <div className="flex justify-between bg-indigo-500 p-3 uppercase font-black text-black items-center">
    <div className="navbar-title">
      <h1><span className="text-white">hallo</span>.wibu</h1>
      </div>
        <ul>
          <li className="flex gap-4 font-medium items-center">
            <Link href="\">home</Link>
            {/* <Link href="">home</Link> */}
            <input type="text" placeholder="cari anime" className="bg-amber-50 text-balck p-1 rounded-2xl" />
          </li>
        </ul>
  </div>
)
}
export default Navbar