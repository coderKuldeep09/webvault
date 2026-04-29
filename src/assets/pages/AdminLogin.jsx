import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { 
  Moon, Sun, Trash2, CloudUpload, 
  LayoutGrid, Maximize2, Heart, Sparkles, Scan, X, Search
} from "lucide-react";
import { useTheme } from "./ThemeProvider"; 
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const theme = useTheme();
  const darkMode = theme?.darkMode || false;
  const setDarkMode = theme?.setDarkMode || (() => {});

  const [allPhotos, setAllPhotos] = useState([]); 
  const [displayPhotos, setDisplayPhotos] = useState([]); 
  const [isScanning, setIsScanning] = useState(false);
  const [scanPreview, setScanPreview] = useState(null);
  const [selectedImg, setSelectedImg] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Haldi", "Mehendi", "Wedding", "Reception"];

  const onDrop = (files) => {
    const file = files[0];
    setScanPreview(URL.createObjectURL(file));
    setIsScanning(true);
    toast.loading("Scanning Face...", { id: "scan" });

    setTimeout(() => {
      setIsScanning(false);
      toast.success("Matches Found!", { id: "scan" });
      setDisplayPhotos(allPhotos.filter(img => img.hasFace === true));
    }, 2000);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: {'image/*': []},
    multiple: false 
  });

  useEffect(() => {
    if (activeCategory === "All") {
      setDisplayPhotos(allPhotos);
    } else {
      setDisplayPhotos(allPhotos.filter(img => img.category === activeCategory));
    }
  }, [activeCategory, allPhotos]);

  return (
    // overflow-hidden yahan zaroori hai taaki poora page scroll na ho
    <div className={`h-screen w-full overflow-hidden flex flex-col transition-colors duration-500 ${darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-[#fffafa] text-gray-900'}`}>
      
      {/* CSS for Hide/Custom Scrollbar */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scroll::-webkit-scrollbar { width: 5px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #ec4899; border-radius: 10px; }
      `}</style>

      {/* LIGHTBOX */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <button onClick={() => setSelectedImg(null)} className="absolute top-10 right-10 text-white hover:rotate-90 transition-transform">
            <X size={40} />
          </button>
          <img src={selectedImg} className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl" alt="Zoomed" />
        </div>
      )}

      {/* FIXED HEADER */}
      <header className="flex-none pt-8 pb-4 px-10 max-w-[1800px] w-full mx-auto flex justify-between items-center z-10">
        <div>
          <div className="flex items-center gap-2 text-pink-500 font-black text-[10px] uppercase tracking-[0.4em] mb-1">
            <Scan size={12} className="animate-pulse" /> Face Vault Admin
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter leading-none bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            {activeCategory}
          </h1>
        </div>
        
        <button onClick={() => setDarkMode(!darkMode)} className="p-4 rounded-2xl bg-white dark:bg-gray-900 shadow-xl border dark:border-gray-800 hover:scale-110 transition-all active:scale-95">
          {darkMode ? <Sun className="text-yellow-400" size={20} /> : <Moon className="text-pink-500" size={20} />}
        </button>
      </header>

      {/* MAIN CONTENT AREA - H-FULL & OVERFLOW HIDDEN */}
      <main className="flex-1 overflow-hidden px-10 pb-6 max-w-[1800px] w-full mx-auto grid grid-cols-12 gap-8">
        
        {/* LEFT PANEL: STICKY-LIKE CONTROLS */}
        <div className="col-span-12 lg:col-span-3 h-full flex flex-col gap-6 overflow-hidden">
          
          {/* CATEGORIES - Scrollable if items are many */}
          <div className={`p-6 rounded-[2.5rem] border shadow-xl flex flex-col overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-pink-50'}`}>
             <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Navigation</h2>
             <div className="space-y-2 overflow-y-auto no-scrollbar pr-1">
                {categories.map(cat => (
                   <button 
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${activeCategory === cat ? 'bg-pink-500 text-white shadow-md shadow-pink-200' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400'}`}
                   >
                     <span className="text-sm">{cat}</span>
                     {activeCategory === cat && <Sparkles size={14} />}
                   </button>
                ))}
             </div>
          </div>

          {/* SCAN BOX - Fixed Height */}
          <div className={`flex-1 min-h-[300px] p-6 rounded-[2.5rem] border flex flex-col relative overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-pink-50'}`}>
              <div className="mb-4">
                <h3 className="text-sm font-black uppercase tracking-tight">Facial Search</h3>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Match face in vault</p>
              </div>

              <div {...getRootProps()} className={`flex-1 border-2 border-dashed rounded-[2rem] flex flex-col items-center justify-center p-4 text-center transition-all relative overflow-hidden ${isDragActive ? 'border-pink-500 bg-pink-500/5' : 'border-gray-200 dark:border-gray-700 hover:border-pink-500 cursor-pointer'}`}>
                  <input {...getInputProps()} />
                  
                  {scanPreview ? (
                    <div className="relative w-full h-full rounded-2xl overflow-hidden">
                        <img src={scanPreview} className="w-full h-full object-cover" />
                        {isScanning && (
                            <div className="absolute inset-0 bg-pink-500/20 flex flex-col items-center justify-center">
                                <div className="w-full h-1 bg-pink-500 absolute top-0 animate-scan-line shadow-[0_0_15px_#ec4899]" />
                                <span className="bg-pink-500 text-white text-[8px] font-black px-2 py-1 rounded">MATCHING...</span>
                            </div>
                        )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-pink-500/10 rounded-full flex items-center justify-center mb-2">
                            <CloudUpload size={24} className="text-pink-500" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-tight">
                          Drop face<br/>to find
                        </p>
                    </div>
                  )}
              </div>

              <button 
                onClick={() => { setScanPreview(null); setDisplayPhotos(allPhotos); }}
                className="w-full mt-4 bg-gray-50 dark:bg-black/40 text-gray-400 py-4 rounded-2xl font-black text-[10px] uppercase hover:text-pink-500 transition-all border border-transparent hover:border-pink-500/20"
              >
                Reset Search
              </button>
          </div>
        </div>

        {/* RIGHT: GALLERY DISPLAY - INDEPENDENT SCROLL */}
        <div className="col-span-12 lg:col-span-9 h-full overflow-y-auto custom-scroll pr-4 pb-10">
          {displayPhotos.length > 0 ? (
            <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
              {displayPhotos.map((img) => (
                <div key={img.id} className="relative group rounded-[2.5rem] overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl bg-white dark:bg-gray-900 break-inside-avoid animate-in zoom-in duration-500 hover:shadow-pink-500/10 transition-all">
                  <img 
                    src={img.src} 
                    className="w-full h-auto cursor-zoom-in group-hover:scale-105 transition-transform duration-700" 
                    onClick={() => setSelectedImg(img.src)} 
                    loading="lazy"
                  />
                  
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md text-white text-[8px] font-black px-3 py-1 rounded-full uppercase">
                        {img.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-8 flex items-end justify-between">
                     <div className="flex flex-col">
                        <p className="text-[8px] font-black text-pink-400 uppercase tracking-widest mb-1">Face Identified</p>
                        <p className="text-xs font-bold text-white uppercase tracking-tighter">99.2% Match</p>
                     </div>
                     <button className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-pink-500 transition-colors">
                       <Maximize2 size={16} />
                     </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[80%] flex flex-col items-center justify-center border-4 border-dashed border-gray-100 dark:border-gray-800 rounded-[4rem] text-center p-10">
                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mb-6">
                  <Search size={32} className="text-gray-200" />
                </div>
                <h3 className="text-2xl font-black text-gray-300 uppercase italic">No Matches Found</h3>
                <p className="text-gray-400 text-xs mt-2 max-w-[200px] font-medium leading-relaxed">
                  We couldn't find that face in our vault. Try another photo or browse categories.
                </p>
            </div>
          )}
        </div>
      </main>

      {/* Adding Keyframe for Scan Line in Header Style */}
      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .animate-scan-line {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
}