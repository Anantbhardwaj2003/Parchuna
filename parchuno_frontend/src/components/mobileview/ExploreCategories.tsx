import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ExploreCategoriesProps {
  onCategorySelect: (categoryId: string) => void;
}

export const ExploreCategories: React.FC<ExploreCategoriesProps> = ({ onCategorySelect }) => {
  return (
    <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[16px] font-black text-slate-900 font-['Outfit'] tracking-tight">
          Shop by category
        </h3>
        <button
          onClick={() => onCategorySelect('fruits-veg')}
          className="text-[11px] font-bold text-[#0b5c38] flex items-center gap-0.5 bg-emerald-50 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
        >
          <span>See All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-x-2 gap-y-5">
        {[
          {
            id: 'fruits-veg',
            name: 'Vegetables & Fruits',
            img: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=200&q=80',
            bg: 'bg-[#E8F3EA]'
          },
          {
            id: 'dairy-eggs',
            name: 'Dairy & Breakfast',
            img: 'https://tse3.mm.bing.net/th/id/OIP.rM_9zWrW4KXbzDk-MiW0gQHaE7?r=0&pid=Api&h=220&P=0',
            bg: 'bg-[#EBF4FA]'
          },
          {
            id: 'snacks',
            name: 'Munchies',
            img: 'https://i5.walmartimages.com/asr/b86d349c-3d25-49f7-8ff4-2cd494e90919.76442b0acd289546fe3ae9b82440e21f.jpeg',
            bg: 'bg-[#FFF3E5]'
          },
          {
            id: 'beverages',
            name: 'Cold Drinks',
            img: 'https://static.vecteezy.com/system/resources/thumbnails/040/174/391/small_2x/ai-generated-pictures-of-delicious-and-beautiful-drinks-photo.jpg',
            bg: 'bg-[#FDEFEF]'
          },
          {
            id: 'household',
            name: 'Atta & Rice',
            img: 'https://samruddhiatta.com/admin/uploads/variants/variant_8_1770988786_0.png',
            bg: 'bg-[#FFF8E1]'
          },
          {
            id: 'personal',
            name: 'Personal Care',
            img: 'https://orchidlifesciences.com/wp-content/uploads/2024/06/01-14-01-2048x1407.jpg',
            bg: 'bg-[#F4E8FB]'
          },
          {
            id: 'baby-care',
            name: 'Baby Care',
            img: 'https://2.bp.blogspot.com/-umLV1EzS8Os/UY_azy34hCI/AAAAAAAAI1E/GwxX2D-UmFA/s1600/TUPPERWARE_Nourishing+skin+care+from_photos.jpg',
            bg: 'bg-[#FCE4EC]'
          },
          {
            id: 'bakery',
            name: 'Bakery & Biscuits',
            img: 'https://tse3.mm.bing.net/th/id/OIP.74SvF59rfKqew38di6TNhAHaE7?r=0&pid=Api&h=220&P=0',
            bg: 'bg-[#F3E5F5]'
          }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategorySelect(cat.id)}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-all text-center group"
          >
            <div
              className={`w-[72px] h-[72px] rounded-[22px] ${cat.bg} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 relative`}
            >
              {/* Subtle top-highlight for 3D effect */}
              <div className="absolute inset-0 rounded-[22px] bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>
              
              {/* Circular inset image */}
              <div className="w-[52px] h-[52px] rounded-full overflow-hidden shadow-sm border-[2px] border-white/80 z-10 relative">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" 
                />
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-700 leading-[1.15] tracking-tight w-full px-0.5 line-clamp-2">
              {cat.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
