import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import Masonry from "react-masonry-css";
import { Search, Moon, Sun, Trash2, Upload, ChevronDown, Heart, CloudUpload, Maximize2 } from "lucide-react";
import { useTheme } from "./ThemeProvider"; 
import Skeleton from "./Skeleton"; 
import toast from "react-hot-toast";

// Lightbox Imports
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function OrganiserDashboard() {
  const { darkMode, setDarkMode } = useTheme();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Lightbox State
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const onDrop = (acceptedFiles) => {
    const newImages = acceptedFiles.map(file => ({
      file,
      src: URL.createObjectURL(file), // 'src' key lightbox ke liye zaroori hai
      name: file.name,
      tag: category === "All" ? "General" : category
    }));
    setImages(prev => [...prev, ...newImages]);
    toast.success(`${acceptedFiles.length} photos added to preview!`);
  };

  const handleFinalUpload = () => {
    if (images.length === 0) return;
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setImages([]);
      toast.success("All photos uploaded to WedVault! 🚀");
    }, 3000);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: {'image/*': []} });

  const filteredImages = images.filter(img => 
    img.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || img.tag === category)
  );

  return (
    <div className="min-h-screen pt-24 pb-10 px-4 md:px-8 bg-[#fffcfc] dark:bg-gray-950 transition-colors duration-300">
      
      {/* Lightbox Component */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={filteredImages.map(img => ({ src: img.src }))}
        index={currentIndex}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-400 flex items-center gap-2">
            Organiser Panel <Heart className="text-pink-500 fill-pink-500" size={28} />
          </h1>
        </div>

        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-4 rounded-2xl bg-white dark:bg-gray-900 shadow-xl border border-pink-100 dark:border-gray-800 text-gray-800 dark:text-yellow-400 hover:scale-105 transition"
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800 rounded-[2.5rem] shadow-2xl p-8 sticky top-24">
            
            <button 
              onClick={handleFinalUpload}
              disabled={isUploading || images.length === 0}
              className="w-full mb-8 bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-2xl flex items-center justify-center gap-3 font-bold shadow-lg shadow-pink-200 dark:shadow-none hover:scale-[1.02] transition disabled:opacity-50"
            >
              {isUploading ? <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <CloudUpload size={22} />}
              {isUploading ? "Uploading..." : `Upload ${images.length} Photos`}
            </button>

            <div className="space-y-6">
                <input 
                  type="text" 
                  placeholder="Search preview..." 
                  className="w-full px-5 py-3.5 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-pink-400"
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select 
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 dark:text-white py-3.5 px-5 rounded-2xl outline-none"
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="All">All Events</option>
                  <option value="Haldi">Haldi</option>
                  <option value="Mehendi">Mehendi</option>
                  <option value="Wedding">Wedding</option>
                </select>

                <div {...getRootProps()} className="border-2 border-dashed rounded-[2rem] p-8 text-center cursor-pointer bg-gray-50 dark:bg-gray-800 hover:border-pink-300 transition-all">
                  <input {...getInputProps()} />
                  <Upload className="text-pink-500 mx-auto mb-2" size={32} />
                  <p className="text-sm font-bold text-gray-600 dark:text-gray-300 text-center">Add More Photos</p>
                </div>
            </div>
          </div>
        </div>

        {/* Right Side Gallery */}
        <div className="lg:col-span-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><Skeleton /><Skeleton /></div>
          ) : (
            <Masonry
              breakpointCols={{ default: 2, 700: 1 }}
              className="flex gap-6 w-auto"
              columnClassName="bg-clip-padding"
            >
              {filteredImages.map((img, i) => (
                <div key={i} className="mb-6 group relative rounded-[2rem] overflow-hidden shadow-xl bg-white dark:bg-gray-800 border border-white dark:border-gray-700 transition-all">
                  
                  {/* Image Click to Open Lightbox */}
                  <div 
                    className="cursor-zoom-in overflow-hidden"
                    onClick={() => { setCurrentIndex(i); setOpen(true); }}
                  >
                    <img src={img.src} alt="" className="w-full h-auto transform group-hover:scale-110 transition duration-700" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                       <Maximize2 className="text-white" size={32} />
                    </div>
                  </div>
                  
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-pink-600 text-[10px] px-3 py-1.5 rounded-full font-bold shadow-lg pointer-events-none">
                    {img.tag}
                  </div>

                  <button 
                    onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                    className="absolute top-4 right-4 p-3 bg-red-500 text-white rounded-2xl opacity-0 group-hover:opacity-100 transition shadow-xl z-10"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </Masonry>
          )}
        </div>
      </div>
    </div>
  );
}

