import { useState, useCallback, useEffect, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { 
  Upload, Search, RefreshCw, Heart, 
  ChevronDown, X, Scan, Sparkles, Camera, Maximize2, Image as ImageIcon, Download
} from "lucide-react";
import toast from "react-hot-toast";

export default function UserPage() {
  const [image, setImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [category, setCategory] = useState("All");
  const [matchedPhotos, setMatchedPhotos] = useState([]); 
  const [selectedImg, setSelectedImg] = useState(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  // 1. Mock Data (AI Results)
  const allPhotos = useMemo(() => [
    { id: 1, src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800", category: "Wedding" },
    { id: 2, src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", category: "Haldi" },
    { id: 3, src: "https://images.unsplash.com/photo-1595191151601-2422029e7a71?w=800", category: "Mehendi" },
    { id: 4, src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", category: "Wedding" },
    { id: 5, src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800", category: "Reception" },
    { id: 6, src: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800", category: "Mehendi" },
  ], []);

  // 2. Logic: Filter and Search
  const handleSearch = useCallback(() => {
    if (!image) return toast.error("Please upload your face first!");
    
    setIsScanning(true);
    toast.loading("AI is matching your face...", { id: "search" });

    setTimeout(() => {
      setIsScanning(false);
      
      const filtered = category === "All" 
        ? allPhotos 
        : allPhotos.filter(img => img.category === category);
      
      setMatchedPhotos(filtered); 
      
      if(filtered.length > 0) {
        toast.success(`Found ${filtered.length} matches!`, { id: "search" });
      } else {
        toast.error(`No photos found in ${category}`, { id: "search" });
      }
    }, 1500);
  }, [image, category, allPhotos]);

  // Auto-filter update
  useEffect(() => {
    if (image && matchedPhotos.length > 0) {
      handleSearch();
    }
  }, [category]);

  // 3. Zoom & Dropzone Handlers
  const openZoom = (src) => { setSelectedImg(src); setZoomOpen(true); };
  const closeZoom = () => { setZoomOpen(false); setSelectedImg(null); };

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setImage(Object.assign(file, { preview: URL.createObjectURL(file) }));
      setMatchedPhotos([]); 
      toast.success("Selfie Captured! ✨");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': [] }, multiple: false
  });

  return (
    <div className="h-screen w-full bg-[#fffcfc] dark:bg-[#050505] text-gray-900 dark:text-white flex flex-col overflow-hidden transition-all duration-500 relative font-sans">
      
      <style>{`
        @keyframes scan { 0% { top: 0%; } 100% { top: 100%; } }
        .animate-scan-line { animation: scan 2s linear infinite; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #ec4899; border-radius: 10px; }
        .masonry-columns { column-count: 3; column-gap: 1.5rem; }
        @media (max-width: 1200px) { .masonry-columns { column-count: 2; } }
        @media (max-width: 768px) { .masonry-columns { column-count: 1; } }
        .break-inside-avoid { break-inside: avoid; }
      `}</style>

      {/* ZOOM LIGHTBOX */}
      {zoomOpen && selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <button onClick={closeZoom} className="absolute top-8 right-8 text-white/50 hover:text-white transition-all hover:rotate-90">
            <X size={40} strokeWidth={1} />
          </button>
          <img src={selectedImg} className="max-w-full max-h-[90vh] rounded-[2rem] shadow-2xl border border-white/10" alt="Zoomed" />
        </div>
      )}

      {/* HEADER */}
      <header className="flex-none pt-8 pb-4 px-10 max-w-[1800px] w-full mx-auto flex justify-between items-center z-10">
        <div>
          <div className="flex items-center gap-2 text-pink-500 font-black text-[10px] uppercase tracking-[0.5em] mb-1">
            <Sparkles size={12} className="animate-pulse" /> Find Your Moments
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter leading-none bg-gradient-to-r from-gray-900 to-pink-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
            WedVault AI<span className="text-pink-500">.</span>
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default text-pink-500">
          <Heart size={14} fill="currentColor" />
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400">Personalized</span>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 overflow-hidden px-10 pb-6 max-w-[1800px] w-full mx-auto grid grid-cols-12 gap-8 mt-4">
        
        {/* LEFT: CONTROLS */}
        <div className="col-span-12 lg:col-span-3 h-full flex flex-col gap-6 overflow-hidden pr-2">
          
          <div className="p-6 rounded-[2.5rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl shadow-black/5">
             <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4 block ml-2">Ceremony</label>
             <div className="relative">
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none bg-gray-50 dark:bg-black/40 border border-transparent dark:border-gray-800 py-4 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest outline-none focus:ring-2 focus:ring-pink-500/20 transition-all cursor-pointer"
                >
                  <option value="All">All Functions</option>
                  <option value="Haldi">Haldi Ceremony</option>
                  <option value="Mehendi">Mehendi Night</option>
                  <option value="Wedding">The Wedding</option>
                  <option value="Reception">Reception Party</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-pink-500 pointer-events-none" size={16} />
             </div>
          </div>

          <div className="flex-1 p-6 rounded-[2.5rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl shadow-black/5 flex flex-col min-h-[300px]">
              <div className="mb-4 ml-2">
                <h3 className="text-xs font-black uppercase tracking-widest">Identify Face</h3>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">AI Matching</p>
              </div>

              <div {...getRootProps()} className={`flex-1 border-2 border-dashed rounded-[2rem] flex flex-col items-center justify-center p-4 text-center transition-all relative overflow-hidden ${isDragActive ? 'border-pink-500 bg-pink-50 dark:bg-pink-500/5' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-black/20 hover:border-pink-500 cursor-pointer'}`}>
                  <input {...getInputProps()} />
                  {image ? (
                    <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                        <img src={image.preview} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        {isScanning && (
                            <div className="absolute inset-0 bg-pink-500/10 flex flex-col items-center justify-center">
                                <div className="w-full h-1 bg-pink-500 absolute top-0 animate-scan-line shadow-[0_0_15px_#ec4899]" />
                                <span className="bg-pink-500 text-white text-[8px] font-black px-2 py-1 rounded">MATCHING AI...</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center backdrop-blur-sm">
                           <Camera className="text-white" size={20} />
                        </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-pink-500/10 rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <Scan size={24} className="text-pink-500" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-tight">
                          Drop Selfie<br/>to find you
                        </p>
                    </div>
                  )}
              </div>

              <button 
                onClick={handleSearch}
                disabled={isScanning || !image}
                className="w-full mt-6 bg-gray-950 dark:bg-pink-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 active:scale-95 disabled:opacity-20 transition-all shadow-xl shadow-pink-500/10 hover:shadow-pink-500/20"
              >
                {isScanning ? <RefreshCw className="animate-spin" size={16} /> : <Search size={16} />}
                {isScanning ? "Scanning..." : "Search My Photos"}
              </button>
          </div>
        </div>

        {/* RIGHT: GALLERY & DYNAMIC HEADING */}
        <div className="col-span-12 lg:col-span-9 h-full flex flex-col overflow-hidden">
          
          <div className="flex items-end justify-between mb-6 px-2">
            <div className="animate-in fade-in slide-in-from-left duration-500">
              <h2 className="text-4xl font-black italic tracking-tighter leading-none">
                {matchedPhotos.length > 0 ? (
                  <>{category === "All" ? "All Moments" : `${category} Gallery`}<span className="text-pink-500">.</span></>
                ) : "Your Vault"}
              </h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-2 italic">
                {matchedPhotos.length > 0 ? `AI Identified ${matchedPhotos.length} Photos` : "Upload a selfie to begin the search"}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar pb-20">
            {matchedPhotos.length > 0 ? (
              <div className="masonry-columns animate-in fade-in zoom-in duration-700">
                {matchedPhotos.map((img) => (
                  <div key={img.id} className="break-inside-avoid relative group rounded-[2.5rem] overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl bg-white dark:bg-gray-900 transition-all hover:translate-y-[-5px] mb-6">
                    <img 
                      src={img.src} 
                      className="w-full h-auto cursor-zoom-in group-hover:scale-105 transition-transform duration-700" 
                      onClick={() => openZoom(img.src)} 
                      alt="Matched moment"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/60 backdrop-blur-md text-white text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-white/10">
                          {img.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-6 flex items-end justify-between pointer-events-none">
                       <p className="text-[10px] font-black text-pink-400 uppercase tracking-widest">Match Score: 98%</p>
                       <div className="flex gap-2 pointer-events-auto">
                          <button onClick={() => openZoom(img.src)} className="p-3 bg-white/10 backdrop-blur-md rounded-xl text-white hover:bg-pink-500 transition-colors">
                            <Maximize2 size={16} />
                          </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center border-4 border-dashed border-gray-100 dark:border-gray-800 rounded-[4rem] text-center p-12 bg-white/50 dark:bg-transparent">
                  <div className="w-24 h-24 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mb-6">
                    <ImageIcon size={40} className="text-gray-200" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-300 uppercase italic tracking-tighter">No Photos Scanned Yet</h3>
                  <p className="text-gray-400 text-xs mt-3 max-w-xs font-medium leading-relaxed italic">
                    Once you upload a selfie, our AI will automatically organize your photos into categories.
                  </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}