import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import Masonry from "react-masonry-css";
import { 
  Search, Moon, Sun, Trash2, Upload, CloudUpload, 
  Plus, X, FolderPlus, Image as ImageIcon, Send
} from "lucide-react";
import { useTheme } from "./ThemeProvider"; 
import toast from "react-hot-toast";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
// Optional: Fullscreen plugin for even better experience
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

export default function OrganiserDashboard() {
  const theme = useTheme();
  const darkMode = theme?.darkMode || false;
  const setDarkMode = theme?.setDarkMode || (() => {});

  const [images, setImages] = useState([]);
  const [categories, setCategories] = useState([]); // Default categories
  const [activeCategory, setActiveCategory] = useState();
  const [newCatName, setNewCatName] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  // Lightbox States
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => {
      clearTimeout(timer);
      images.forEach(img => URL.revokeObjectURL(img.src));
    };
  }, []);

  const addCategory = () => {
    const trimmed = newCatName.trim();
    if (!trimmed || categories.includes(trimmed)) return;
    setCategories([...categories, trimmed]);
    setActiveCategory(trimmed);
    setNewCatName("");
    toast.success(`Category "${trimmed}" Created`);
  };

  const removeCategory = (cat) => {
    const updated = categories.filter(c => c !== cat);
    setCategories(updated);
    setImages(images.filter(img => img.category !== cat));
    if (activeCategory === cat) setActiveCategory(updated[0] || "");
    toast.error("Category Removed");
  };

  const onDrop = (files) => {
    if (!activeCategory) return toast.error("Create a category first!");
    const newImgs = files.map(f => ({
      id: crypto.randomUUID(), 
      src: URL.createObjectURL(f), 
      category: activeCategory, 
      name: f.name,
      size: (f.size / 1024 / 1024).toFixed(2)
    }));
    setImages([...images, ...newImgs]);
    toast.success(`Added ${files.length} photos`);
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: {'image/*': []} });

  const filteredImages = images.filter(img => img.category === activeCategory);

  return (
    <div className={`h-screen overflow-hidden flex flex-col transition-all duration-300 ${darkMode ? 'bg-gray-950 text-white' : 'bg-[#fffcfc] text-gray-900'}`}>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #db2777; border-radius: 10px; }
        .custom-scrollbar { scrollbar-width: thin; scrollbar-color: #db2777 transparent; }
      `}</style>

      {/* LIGHTBOX COMPONENT - Full Screen viewer */}
      <Lightbox 
        open={open} 
        close={() => setOpen(false)} 
        index={currentIndex} 
        slides={filteredImages.map(img => ({ src: img.src }))} 
        plugins={[Fullscreen]} // Optional plugin
      />

      {/* FIXED TOP HEADER */}
      <header className="flex-none pt-10 pb-6 px-8 max-w-[1600px] w-full mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-pink-600 via-rose-500 to-orange-400 bg-clip-text text-transparent italic tracking-tighter">
            WEDVAULT
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.4em] text-[10px] mt-1 ml-1">Organizer Dashboard</p>
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-4 rounded-2xl bg-white dark:bg-gray-900 shadow-xl border border-pink-50 dark:border-gray-800 transition-all active:scale-95"
        >
          {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-pink-500" />}
        </button>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-hidden px-8 pb-8 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT PANEL */}
        <div className="lg:col-span-4 xl:col-span-3 h-full">
          <div className={`flex flex-col h-full rounded-[2.5rem] shadow-2xl border transition-all ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-white'}`}>
            
            <div className="p-6 flex-none">
              <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Manage Events</h2>
              <div className="flex gap-2">
                <input 
                  value={newCatName} 
                  onChange={(e) => setNewCatName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                  placeholder="New Category..." 
                  className="flex-1 bg-gray-50 dark:bg-gray-800 p-3.5 rounded-2xl text-sm outline-none border-2 border-transparent focus:border-pink-200 transition-all"
                />
                <button onClick={addCategory} className="bg-pink-500 text-white p-3.5 rounded-2xl hover:bg-pink-600 shadow-lg active:scale-90 transition-all">
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 space-y-2 custom-scrollbar">
              {categories.map(cat => (
                <div 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)} 
                  className={`group flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${
                    activeCategory === cat ? 'bg-pink-500 text-white shadow-md shadow-pink-200' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="font-bold text-sm truncate">{cat}</span>
                  <button onClick={(e) => { e.stopPropagation(); removeCategory(cat); }} className="p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-6 flex-none bg-gray-50/50 dark:bg-gray-800/20 rounded-b-[2.5rem]">
              <div {...getRootProps()} className={`p-6 border-2 border-dashed rounded-[2rem] text-center transition-all ${activeCategory ? 'border-pink-200 hover:border-pink-500 bg-white dark:bg-gray-800 cursor-pointer' : 'opacity-30'}`}>
                <input {...getInputProps()} />
                <CloudUpload className="mx-auto text-pink-500 mb-2" size={24} />
                <p className="text-[10px] font-black uppercase text-gray-500 tracking-tighter">
                  {activeCategory ? `Add to ${activeCategory}` : "Select Folder"}
                </p>
              </div>

              <button 
                onClick={() => {
                  setIsUploading(true);
                  setTimeout(() => { setIsUploading(false); setImages([]); toast.success("Uploaded!"); }, 2000);
                }}
                disabled={images.length === 0 || isUploading}
                className="w-full mt-4 bg-gray-900 dark:bg-pink-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 disabled:opacity-20 transition-all active:scale-95"
              >
                {isUploading ? <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full" /> : <Send size={18} />}
                UPLOAD ALL {images.length > 0 && `(${images.length})`}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - Viewport Scrollable */}
        <div className="lg:col-span-8 xl:col-span-9 h-full overflow-y-auto custom-scrollbar pr-2">
          {activeCategory ? (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="mb-10 flex justify-between items-end border-b pb-6 dark:border-gray-800 sticky top-0 bg-[#fffcfc] dark:bg-gray-950 z-10 pt-2">
                <div>
                  <div className="flex items-center gap-2 text-pink-500 font-black text-xs uppercase tracking-widest mb-2">
                    <div className="w-12 h-[2px] bg-pink-500" /> Active Folder
                  </div>
                  <h2 className="text-6xl font-black uppercase tracking-tighter dark:text-white leading-none">{activeCategory}</h2>
                </div>
                <div className="bg-white dark:bg-gray-900 p-4 rounded-3xl shadow-sm border dark:border-gray-800 min-w-[100px] text-center">
                   <p className="text-[10px] font-black text-gray-400 uppercase">Items</p>
                   <p className="text-2xl font-black text-pink-500">{filteredImages.length}</p>
                </div>
              </div>

              {loading ? (
                 <div className="grid grid-cols-3 gap-6">
                    {[1,2,3,4,5,6].map(i => <div key={i} className="h-64 bg-gray-100 dark:bg-gray-800 rounded-[2.5rem] animate-pulse" />)}
                 </div>
              ) : filteredImages.length > 0 ? (
                <Masonry breakpointCols={{default: 3, 1100: 2, 700: 1}} className="flex -ml-6 w-auto" columnClassName="pl-6">
                  {filteredImages.map((img, i) => (
                    <div key={img.id} className="relative group rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl border-4 border-white dark:border-gray-800 bg-white dark:bg-gray-900">
                      {/* Image Click Trigger */}
                      <img 
                        src={img.src} 
                        alt={img.name}
                        className="w-full h-auto object-cover cursor-zoom-in group-hover:scale-110 transition-transform duration-700" 
                        onClick={() => { setCurrentIndex(i); setOpen(true); }} 
                      />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-white">
                        {img.size} MB
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-6 flex items-end justify-between pointer-events-none">
                         <button 
                           onClick={(e) => { 
                             e.stopPropagation(); // Lightbox open hone se rokne ke liye
                             setImages(images.filter(x => x.id !== img.id));
                           }} 
                           className="p-3 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-all shadow-lg active:scale-90 pointer-events-auto"
                         >
                            <Trash2 size={16} />
                         </button>
                      </div>
                    </div>
                  ))}
                </Masonry>
              ) : (
                <div className="h-[400px] mt-10 flex flex-col items-center justify-center bg-white/50 dark:bg-gray-900/50 rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-gray-800">
                  <ImageIcon size={60} className="text-gray-200 mb-4" />
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Empty Folder</p>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center p-12 bg-white dark:bg-gray-900 rounded-[5rem] shadow-inner">
               <div>
                  <FolderPlus size={100} className="mx-auto text-gray-100 dark:text-gray-800 mb-8" />
                  <h2 className="text-4xl font-black text-gray-300 uppercase tracking-tighter italic">Select Folder</h2>
                  <p className="text-gray-400 mt-4 text-sm font-medium">Please create a category or choose one from the left sidebar.</p>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}