import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Search,
  Clock,
  Navigation,
  Map as MapIcon,
  LayoutGrid,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Smartphone
} from 'lucide-react';

// Yahan apni real Jaipur locations add ya edit karein
const jaipurLocations = [
  {
    id: 'jpr-01',
    name: 'Campus Kiosk — Block A',
    area: 'Tonk Road',
    address: 'Main Cafeteria Lobby, Sitapura / Tonk Road, Jaipur',
    status: 'Active',
    hours: '24/7 Open',
    categories: ['Cold Beverages', 'Chips & Namkeen', 'Energy Bars'],
    mapsUrl: 'https://maps.google.com/?q=Sitapura+Tonk+Road+Jaipur'
  },
  {
    id: 'jpr-02',
    name: 'Commercial Hub Point',
    area: 'Malviya Nagar',
    address: 'Ground Floor, Near Lift Lobby, Malviya Nagar, Jaipur',
    status: 'Active',
    hours: '8:00 AM – 11:00 PM',
    categories: ['Packaged Snacks', 'Chocolates', 'Cold Coffee'],
    mapsUrl: 'https://maps.google.com/?q=Malviya+Nagar+Jaipur'
  },
  {
    id: 'jpr-03',
    name: 'Fitness Zone Vending Spot',
    area: 'Vaishali Nagar',
    address: 'Amrapali Circle, 1st Floor Lounge, Vaishali Nagar, Jaipur',
    status: 'Active',
    hours: '6:00 AM – 10:30 PM',
    categories: ['Protein Bars', 'Electrolytes', 'Healthy Bites'],
    mapsUrl: 'https://maps.google.com/?q=Vaishali+Nagar+Jaipur'
  },
  {
    id: 'jpr-04',
    name: 'Metro Junction Kiosk',
    area: 'Mansarovar',
    address: 'Near Exit Gate 2, Mansarovar, Jaipur',
    status: 'Coming Soon',
    hours: 'Launching Soon',
    categories: ['Quick Snacks', 'Biscuits', 'Juices'],
    mapsUrl: 'https://maps.google.com/?q=Mansarovar+Jaipur'
  }
];

const areas = ['All', 'Tonk Road', 'Malviya Nagar', 'Vaishali Nagar', 'Mansarovar'];

export default function LocationsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  const filteredLocations = useMemo(() => {
    return jaipurLocations.filter((loc) => {
      const matchesArea = selectedArea === 'All' || loc.area === selectedArea;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        loc.name.toLowerCase().includes(q) ||
        loc.area.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q) ||
        loc.categories.some((cat) => cat.toLowerCase().includes(q));
      return matchesArea && matchesSearch;
    });
  }, [searchQuery, selectedArea]);

  const activeCount = jaipurLocations.filter((l) => l.status === 'Active').length;

  return (
    <section
      id="locations"
      className="py-12 sm:py-16 lg:py-24 bg-[#fffdf9] border-t border-orange-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Quick Stats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-3">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Live in Jaipur</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
              Find a Yumbitee Machine Near You
            </h2>
            <p className="mt-2.5 sm:mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
              24/7 cashless snacks, chilled drinks, and packaged favourites across key spots in Jaipur.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
            <div className="px-3 sm:px-4 py-2.5 rounded-2xl bg-orange-50 border border-orange-200/70 text-center sm:min-w-[100px]">
              <div className="text-lg sm:text-xl font-extrabold text-orange-600">{activeCount}+</div>
              <div className="text-[11px] sm:text-xs text-gray-600 font-medium">Active Spots</div>
            </div>
            <div className="px-3 sm:px-4 py-2.5 rounded-2xl bg-white border border-gray-200/90 text-center sm:min-w-[110px]">
              <div className="text-lg sm:text-xl font-extrabold text-gray-900">24/7</div>
              <div className="text-[11px] sm:text-xs text-gray-600 font-medium">Instant Access</div>
            </div>
            <div className="px-3 sm:px-4 py-2.5 rounded-2xl bg-white border border-gray-200/90 flex items-center justify-center sm:justify-start gap-2">
              <Smartphone className="w-4 h-4 text-orange-500 shrink-0 hidden sm:block" />
              <div className="text-center sm:text-left">
                <div className="text-xs font-bold text-gray-900">100% Cashless</div>
                <div className="text-[10px] sm:text-[11px] text-gray-500">UPI / QR / Cards</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search, Area Filter Pills & View Switcher */}
        <div className="bg-[#faf7f2] p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-orange-200/60 mb-6 sm:mb-8 space-y-3.5 sm:space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-grow max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search area, landmark, or snack..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
              />
            </div>

            {/* Grid / Map View Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-white border border-gray-200 self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>
          </div>

          {/* Area Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {areas.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setSelectedArea(area)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                  selectedArea === area
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-orange-400 hover:text-orange-600'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Content: Cards View OR Map View */}
        {viewMode === 'grid' ? (
          filteredLocations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredLocations.map((loc) => (
                <div
                  key={loc.id}
                  className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-orange-100/90 bg-white shadow-sm hover:shadow-xl hover:shadow-orange-500/5 hover:border-orange-300/70 transition-all duration-300 flex flex-col justify-between gap-4 sm:gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <span className="text-[11px] sm:text-xs font-bold text-orange-600 uppercase tracking-wider">
                          {loc.area}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-0.5 leading-snug">
                          {loc.name}
                        </h3>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold shrink-0 ${
                          loc.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        <span>{loc.status}</span>
                      </span>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-gray-600">
                      <p className="flex items-start gap-2 leading-relaxed">
                        <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                        <span>{loc.hours}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4">
                      {loc.categories.map((cat) => (
                        <span
                          key={cat}
                          className="px-2.5 py-1 rounded-lg bg-orange-50/80 border border-orange-100 text-gray-700 text-[11px] sm:text-xs font-medium"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-4 border-t border-gray-100">
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-gray-900 text-white text-xs sm:text-sm font-semibold hover:bg-orange-600 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 shrink-0" />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href="#feedback"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl border border-gray-200 text-gray-700 text-xs sm:text-sm font-medium hover:border-orange-400 hover:text-orange-600 transition-colors"
                    >
                      Request Restock / Feedback
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 sm:py-12 px-4 rounded-2xl sm:rounded-3xl border border-dashed border-gray-300 bg-white">
              <p className="text-gray-700 font-medium text-sm sm:text-base">
                No machines found for &ldquo;{searchQuery}&rdquo; in {selectedArea}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedArea('All');
                }}
                className="mt-3 text-sm font-semibold text-orange-600 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )
        ) : (
          /* Map View */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            <div className="lg:col-span-2 rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200 shadow-sm min-h-[280px] sm:min-h-[380px] bg-gray-100">
              <iframe
                title="Yumbitee Jaipur Locations Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  selectedArea === 'All' ? 'Jaipur, Rajasthan' : `${selectedArea}, Jaipur, Rajasthan`
                )}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[280px] sm:min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-3 max-h-[320px] lg:max-h-[420px] overflow-y-auto pr-1">
              {filteredLocations.map((loc) => (
                <a
                  key={loc.id}
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-2xl border border-gray-200 bg-white hover:border-orange-400 hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-orange-600">{loc.area}</span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {loc.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 mt-1 text-sm">{loc.name}</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{loc.address}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-900 mt-2">
                    <span>Open in Maps</span>
                    <Navigation className="w-3 h-3" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Bridge CTA Card: "Apne Area Mein Chahiye?" -> Scrolls to #contact Form */}
        <div className="mt-8 sm:mt-12 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gray-900 text-white flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 sm:gap-6 shadow-lg">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Apne Area Mein Chahiye?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold leading-snug">
              Don&rsquo;t see a Yumbitee machine near you in Jaipur?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
              Tell us which college, office, gym, or society needs a smart vending machine—we&rsquo;ll evaluate your spot next.
            </p>
          </div>

          <a
            href="#contact"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors shrink-0 shadow-sm text-sm sm:text-base"
          >
            <span>Suggest Your Location</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}