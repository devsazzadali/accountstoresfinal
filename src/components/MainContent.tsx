import { Search, Flame, ShieldCheck, MonitorPlay, Tv, Zap, CheckCircle2, ThumbsUp, ThumbsDown, MinusCircle, Globe } from "lucide-react";

const FEATURED_ITEMS = [
  {
    id: 1,
    title: "HULU NO ADS🔥FAST DELIVERY🔥3 MONTHS",
    sold: 676,
    price: 3.00,
    image: "https://picsum.photos/seed/hulu/200/200",
    badge: "🔥"
  },
  {
    id: 2,
    title: "Personal Account - NFLX 30days 4K UHD Premium - 1 Month-Need VPN",
    sold: 11886,
    price: 2.75,
    image: "https://picsum.photos/seed/netflix/200/200",
    badge: "NETFLIX"
  },
  {
    id: 3,
    title: "🟢✅ Strong 8K IPTV🔥NO LAG🔥 PRIVATE🔥Subscription 12 Months – 4K & 8K UHD...",
    sold: 567,
    price: 33.75,
    image: "https://picsum.photos/seed/iptv/200/200",
    badge: "8K"
  }
];

const CATEGORIES = [
  { name: "NETFLIX Account", offers: 28 },
  { name: "Hulu Accounts", offers: 2 },
  { name: "IP TV Accounts", offers: 8 },
  { name: "DZ Accounts", offers: 2 },
  { name: "IP TV P2P Accounts", offers: 5 },
  { name: "Strong 8K IP TV Accounts", offers: 5 },
  { name: "B1G IP TV Accounts", offers: 4 },
  { name: "TiviOne IP TV Accounts", offers: 4 },
  { name: "TREX IP TV Accounts", offers: 4 },
  { name: "EVESTV IP TV Accounts", offers: 4 },
  { name: "Ultra 8k IP TV Accounts", offers: 4 },
  { name: "Eagle 4K IP TV Accounts", offers: 4 },
  { name: "Mega IP TV Accounts", offers: 4 },
  { name: "Eagle IP TV Accounts", offers: 4 },
  { name: "MAX Ott IP TV Accounts", offers: 4 },
];

const REVIEWS = [
  { type: 'positive', text: 'NETFLIX Account', buyer: 'Trapos***ich', date: '26/02/2026' },
  { type: 'positive', text: 'Delivered quickly. Excellent service. Good response times. Eagle 4K IP TV Accounts', buyer: 'Hou199***991', date: '26/02/2026' },
  { type: 'positive', text: 'Recieved and working, thanks. NETFLIX Account', buyer: 'Ahmada***ine', date: '26/02/2026' },
  { type: 'positive', text: '*** instant delivery *** product as described *** thx again ***. DZ Accounts', buyer: 'LeChuc***uck', date: '26/02/2026' },
  { type: 'positive', text: 'good. Hulu Accounts', buyer: 'Tilen2***n20', date: '25/02/2026' },
  { type: 'negative', text: 'The seller made two replacements, and it stopped working almost immediately. I don\'t recommend it. NETFLIX Account', buyer: 'timohf***ika', date: '25/02/2026' },
  { type: 'positive', text: 'perfect. NETFLIX Account', buyer: 'Freefo***all', date: '25/02/2026' },
  { type: 'positive', text: 'Bought 6 month subsription, stopped working in 2 weeks. Seller not responsive. HBO Max Accounts', buyer: 'dr.tse***rma', date: '25/02/2026' },
  { type: 'positive', text: 'Delivered exactly what i wanted in about 30-45 mins. IP TV Accounts', buyer: 'Hayyan***n--', date: '25/02/2026' },
  { type: 'positive', text: 'Great seller, fastest delivery. TiviOne IP TV Accounts', buyer: 'sk_mis***isc', date: '25/02/2026' },
];

export function MainContent() {
  return (
    <div className="flex-1 min-w-0">
      {/* Featured List */}
      <div className="mb-8">
        <h2 className="text-lg font-medium text-[#111111] mb-4">Featured List</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_ITEMS.map((item) => (
            <div key={item.id} className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full">
              <div className="flex p-3 gap-3">
                <div className="w-20 h-20 shrink-0 bg-gray-900 rounded overflow-hidden relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute top-1 left-1 bg-black/50 text-white text-[10px] px-1 rounded">
                        {item.badge}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm text-gray-800 line-clamp-2 mb-1 leading-snug" title={item.title}>
                        {item.title}
                    </h3>
                    <div className="text-xs text-[#00C975] mb-2">{item.sold} Sold</div>
                </div>
              </div>
              <div className="mt-auto px-3 pb-3 flex justify-end">
                <div className="text-gray-500 text-xs self-end mb-1 mr-1">$</div>
                <div className="text-lg font-medium text-gray-600">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Categories */}
      <div className="bg-white rounded shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-medium text-[#111111] mb-6">All Categories</h2>
        
        <div className="border-b border-gray-200 mb-6">
            <button className="text-[#FF3333] border-b-2 border-[#FF3333] pb-2 px-1 text-sm font-medium">
                Accounts(86)
            </button>
        </div>

        <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
                type="text" 
                placeholder="Find all products in Accounts" 
                className="w-full border border-gray-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-gray-400"
            />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, idx) => (
                <div key={idx} className="bg-[#F5F1E6] rounded p-4 flex flex-col items-center justify-center text-center hover:bg-[#ebe5d5] transition-colors cursor-pointer relative group h-24">
                    <div className="absolute top-2 right-2 bg-[#B8A88A] text-white text-[10px] px-1.5 py-0.5 rounded opacity-80 group-hover:opacity-100">
                        {cat.offers} Offers
                    </div>
                    <span className="text-xs font-medium text-gray-700 mt-2">{cat.name}</span>
                </div>
            ))}
        </div>
      </div>

      {/* Seller Feedback */}
      <div className="bg-white rounded shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-[#111111] mb-6">Seller Feedback</h2>
        
        <div className="bg-gray-50 rounded p-4 mb-4 text-sm text-gray-500">
            All reviews 17439
        </div>

        <div className="space-y-0">
            {REVIEWS.map((review, idx) => (
                <div key={idx} className="flex items-start gap-4 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors px-2">
                    <div className="shrink-0 mt-1">
                        {review.type === 'positive' ? (
                            <div className="flex items-center gap-1 text-[#00C975] text-xs">
                                <ThumbsUp className="w-3 h-3" />
                                <span>Positive</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1 text-[#FF3333] text-xs">
                                <MinusCircle className="w-3 h-3" />
                                <span>Negative</span>
                            </div>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-blue-600 mb-1 line-clamp-2">{review.text}</p>
                        <div className="text-[10px] text-gray-400">{review.text.split('.').pop()?.trim() || 'Product'}</div>
                    </div>
                    <div className="shrink-0 text-right">
                        <div className="text-xs text-gray-900 font-medium mb-1">buyer</div>
                        <div className="text-xs text-gray-600 mb-1">{review.buyer}</div>
                        <div className="text-[10px] text-gray-400">{review.date}</div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-8 flex justify-center">
            <button className="border border-[#FF3333] text-[#FF3333] px-8 py-2 rounded-full text-sm hover:bg-red-50 transition-colors">
                Loading More
            </button>
        </div>
      </div>
    </div>
  );
}
