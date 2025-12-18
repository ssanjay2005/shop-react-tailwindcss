export default function Login({ onClose }) {
  return (
    <div className="fixed inset-0 bg-white flex justify-center px-4 z-50">
      
      <div className="w-full max-w-md bg-white ">
        
    
        <div className=" text-black flex items-center justify-center relative py-4">
          <button
            onClick={onClose}
            className="absolute right-4 text-2xl"
          >
            ×
          </button>
          
        </div>

       
        <div className="pt-2 pl-3 pb-1 bg-blue-400 ">
          <h2 className=" w-full text-white text-lg font-bold mb-2">
            Shop 
          </h2>
          
        </div>
        <div className="p-6">
          <h2 className="text-lg font-medium mb-4">
            Log in
          </h2>

          <div className="border-2 border-black-950 rounded-lg px-3 py-2 flex items-center gap-2">
            <span className="text-black-950">+91</span>
            <input
              type="tel"
              placeholder="Phone Number"
              className="flex-1 outline-none"
            />
          </div>
          
          <div className="border-2 mt-5 border-black-950 rounded-lg px-3 py-2 flex items-center gap-2">
            <span className="text-black-950">Email Id</span>
            <input
              type="tel"
              placeholder="example@gmail.com"
              className="flex-1 outline-none"
            />
          </div>

         
        </div>
      </div>
    </div>
  );
}
