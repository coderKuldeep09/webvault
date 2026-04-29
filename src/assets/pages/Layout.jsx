 import { TypeAnimation } from "react-type-animation";
 export function Layout({children}) {
    return(
    <>
        {/*LEFT SIDE */}
        <div
            className="h-screen flex bg-cover bg-center"
            style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552')",}}
    >
            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* LEFT SIDE */}
          <div className="w-1/2 text-white flex flex-col justify-center items-center p-10 relative z-10">
           
              <h1 className="text-5xl font-bold mb-6">WedVault 💍</h1>
            

        <TypeAnimation
          sequence={[
            "Capture Wedding Memories 📸",
            2000,
            "Store Unlimited Photos ❤️",
            2000,
            "Share With Loved Ones 👨‍👩‍👧‍👦",
            2000,
          ]}
          speed={40}
          repeat={Infinity}
          className="text-xl text-center"
        />
         </div >

            {/* RIGHT SIDE - CHILDREN */}
        <div className="w-1/2 flex justify-center items-center relative z-10">
            {children}
        </div>
            
            
       </div>
     </>
        
    )}