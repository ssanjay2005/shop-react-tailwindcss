import img1 from "../assets/10 (1).png";
import img2 from "../assets/10 (2).png";
import img3 from "../assets/10 (3).png";
import img4 from "../assets/10 (4).png";

export default function Whitelisted() {
  return (
    <div className="bg-green-100 p-6 rounded-xl">
      <h2 className="text-xl font-semibold mb-4">
        Widest collection
      </h2>

     
      <div className="grid grid-cols-2 gap-4">

       
        <div className="bg-white rounded-xl p-3">
          <img
            src={img1}
            alt="Top Rated"
            className="w-full h-40 object-cover rounded-lg"
          />
       
          <p className="font-semibold">Top Rated</p>
        </div>

        <div className="bg-white rounded-xl p-3">
          <img
            src={img2}
            alt="Top Rated"
            className="w-full h-40 object-cover rounded-lg"
          />
       
          <p className="font-semibold">Top Rated</p>
        </div>

    
        <div className="bg-white rounded-xl p-3">
          <img
            src={img3}
            alt="Trending"
            className="w-full h-40 object-cover rounded-lg"
          />
          <p className="font-semibold mt-2">Trending</p>
        </div>

        <div className="bg-white rounded-xl p-3">
          <img
            src={img4}
            alt="Fashion"
            className="w-full h-40 object-cover rounded-lg"
          />
          <p className="font-semibold mt-2">Fashion Picks</p>
        </div>

      </div>
    </div>
  );
}
