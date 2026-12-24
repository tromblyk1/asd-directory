import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Calendar, MapPin, Clock, Users, Search,
    ExternalLink, Star, Filter, X, ChevronDown, Map, List, Repeat
} from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { format } from "date-fns";
import { EventVerificationBadge } from "@/components/EventVerificationBadge";
import NewsletterSignup from "@/components/NewsletterSignup";

type EventCategory = 'sensory-friendly' | 'support-groups' | 'educational' | 'social' | 'fundraiser' | 'professional-development' | 'recreational' | 'awareness' | 'community' | 'conference' | 'expo' | 'festival' | 'walk-run' | 'other';

const categoryColors: Record<EventCategory, string> = {
    'sensory-friendly': "bg-purple-100 text-purple-800 border-purple-200",
    'support-groups': "bg-blue-100 text-blue-800 border-blue-200",
    educational: "bg-green-100 text-green-800 border-green-200",
    social: "bg-orange-100 text-orange-800 border-orange-200",
    fundraiser: "bg-pink-100 text-pink-800 border-pink-200",
    'professional-development': "bg-indigo-100 text-indigo-800 border-indigo-200",
    recreational: "bg-cyan-100 text-cyan-800 border-cyan-200",
    awareness: "bg-amber-100 text-amber-800 border-amber-200",
    community: "bg-rose-100 text-rose-800 border-rose-200",
    conference: "bg-violet-100 text-violet-800 border-violet-200",
    expo: "bg-sky-100 text-sky-800 border-sky-200",
    festival: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
    'walk-run': "bg-lime-100 text-lime-800 border-lime-200",
    other: "bg-gray-100 text-gray-800 border-gray-200",
};

const categoryNames: Record<string, string> = {
    'sensory-friendly': "Sensory-Friendly",
    'support-groups': "Support Groups",
    educational: "Educational",
    social: "Social",
    fundraiser: "Fundraiser",
    'professional-development': "Professional Development",
    recreational: "Recreational",
    awareness: "Awareness",
    community: "Community",
    conference: "Conference",
    expo: "Expo",
    festival: "Festival",
    'walk-run': "Walk/Run",
    other: "Other"
};

// Helper to format category for display (capitalize properly)
const formatCategory = (category: string | null | undefined): string => {
    if (!category) return 'Other';
    // Check if we have a mapped name first
    if (categoryNames[category]) return categoryNames[category];
    // Otherwise, format the raw value: replace underscores, capitalize each word
    return category
        .replace(/_/g, ' ')
        .replace(/-/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};

// Helper to format age groups for display (capitalize, remove hyphens)
const formatAgeGroup = (age: string): string => {
    return age
        .replace(/_/g, ' ')
        .replace(/-/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};

export default function Events() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedCity, setSelectedCity] = useState("all");
    const [timeFilter, setTimeFilter] = useState("upcoming");
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
    const [MapComponent, setMapComponent] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<'upcoming' | 'ongoing'>('upcoming');

    const { data: events = [], isLoading } = useQuery({
        queryKey: ['events'],
        queryFn: () => base44.entities.Event.list('date', 500),
        initialData: [],
        staleTime: 0,
        refetchOnMount: true,
        refetchOnWindowFocus: false,
    });

    const cities = [...new Set(events.map(e => e.city).filter(Boolean))].sort();

    const today = new Date().toISOString().split('T')[0];

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [searchTerm, selectedCategory, selectedCity, timeFilter]);

    // Dynamic leaflet import for map view
    useEffect(() => {
        if (viewMode === 'map' && typeof window !== 'undefined' && !MapComponent) {
            // Load Leaflet CSS
            const existingLink = document.querySelector('link[href*="leaflet.css"]');
            if (!existingLink) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
                link.crossOrigin = '';
                document.head.appendChild(link);
            }

            import('react-leaflet').then((module) => {
                setMapComponent(() => module);
            });
        }
    }, [viewMode, MapComponent]);

    const filteredEvents = useMemo(() => {
        const maxDate = new Date();
        maxDate.setFullYear(maxDate.getFullYear() + 2); // Only show events within 2 years
        const maxDateStr = maxDate.toISOString().split('T')[0];

        return events.filter(event => {
            // Recurring programs render in the Ongoing Programs section, not the monthly list
            if (event.is_recurring) {
                return false;
            }

            // Filter out events with unrealistic future dates (likely data errors)
            if (event.date > maxDateStr) {
                return false;
            }

            const matchesSearch = !searchTerm ||
                event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.city?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
            const matchesCity = selectedCity === "all" || event.city === selectedCity;

            const isPast = event.date < today;
            const matchesTime = timeFilter === "all" ||
                (timeFilter === "upcoming" && !isPast) ||
                (timeFilter === "past" && isPast);

            return matchesSearch && matchesCategory && matchesCity && matchesTime;
        });
    }, [events, searchTerm, selectedCategory, selectedCity, timeFilter, today]);

    const recurringEvents = useMemo(() => {
        return events.filter(event => {
            if (!event.is_recurring) return false;

            const matchesSearch = !searchTerm ||
                event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.city?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
            const matchesCity = selectedCity === "all" || event.city === selectedCity;

            return matchesSearch && matchesCategory && matchesCity;
        });
    }, [events, searchTerm, selectedCategory, selectedCity]);

    const groupedEvents = useMemo(() => {
        const groups: Record<string, typeof events> = {};
        filteredEvents.forEach(event => {
            const monthKey = format(new Date(event.date + 'T12:00:00'), 'MMMM yyyy');
            if (!groups[monthKey]) {
                groups[monthKey] = [];
            }
            groups[monthKey].push(event);
        });
        return groups;
    }, [filteredEvents]);

    // Count active filters for badge
    const activeFilterCount = [
        selectedCategory !== "all",
        selectedCity !== "all",
        activeTab === 'upcoming' && timeFilter !== "upcoming",
        searchTerm.length > 0
    ].filter(Boolean).length;

    // Count upcoming events for SEO
    const upcomingCount = events.filter(e => e.date >= today).length;

    // SEO structured data
    const eventsSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Autism Events Calendar - Florida",
        "description": "Find sensory-friendly events, support groups, and autism community gatherings across Florida. Searchable calendar of upcoming events for families and individuals affected by autism.",
        "url": "https://floridaautismservices.com/events",
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": filteredEvents.length,
            "itemListElement": filteredEvents.slice(0, 10).map((event, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                    "@type": "Event",
                    "name": event.title,
                    "startDate": event.date,
                    "location": {
                        "@type": "Place",
                        "name": event.venue_name,
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": event.city,
                            "addressRegion": "FL",
                            "addressCountry": "US"
                        }
                    },
                    ...(event.description && { "description": event.description.substring(0, 200) }),
                    ...(event.registration_url && { "url": event.registration_url })
                }
            }))
        },
        "provider": {
            "@type": "Organization",
            "name": "Florida Autism Services Directory",
            "url": "https://floridaautismservices.com"
        }
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://floridaautismservices.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Events",
                "item": "https://floridaautismservices.com/events"
            }
        ]
    };

    // Filter panel content - extracted as inline JSX to avoid focus issues
    const filterContent = (
        <>
            <h2 className="text-lg font-bold text-gray-900 mb-4 hidden lg:block">Filter Events</h2>

            {/* Clear All Filters */}
            {(searchTerm || selectedCategory !== 'all' || selectedCity !== 'all' || timeFilter !== 'upcoming') && (
                <button
                    onClick={() => {
                        setSearchTerm('');
                        setSelectedCategory('all');
                        setSelectedCity('all');
                        setTimeFilter('upcoming');
                    }}
                    className="mb-4 text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
                >
                    <X className="w-3 h-3" />
                    Clear All Filters
                </button>
            )}

            {/* Search */}
            <div className="mb-4 lg:mb-6">
                <label htmlFor="event-search" className="text-sm font-medium text-gray-700 mb-2 block">Search</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        id="event-search"
                        type="text"
                        placeholder="Search events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                </div>
            </div>

            {/* Time Filter - does not apply to Ongoing Programs */}
            {activeTab === 'upcoming' && (
                <div className="mb-4 lg:mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-2">Time</p>
                    <div className="space-y-2">
                        {[
                            { value: "upcoming", label: "Upcoming" },
                            { value: "past", label: "Past Events" },
                            { value: "all", label: "All Events" }
                        ].map(option => (
                            <label key={option.value} className="flex items-center gap-2 cursor-pointer py-1">
                                <input
                                    type="radio"
                                    name="timeFilter"
                                    value={option.value}
                                    checked={timeFilter === option.value}
                                    onChange={(e) => setTimeFilter(e.target.value)}
                                    className="w-4 h-4 text-green-600"
                                />
                                <span className="text-sm text-gray-600">{option.label}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}

            {/* Category Filter */}
            <div className="mb-4 lg:mb-6">
                <p className="text-sm font-medium text-gray-700 mb-2">Category</p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                    <label className="flex items-center gap-2 cursor-pointer py-1">
                        <input
                            type="radio"
                            name="category"
                            value="all"
                            checked={selectedCategory === "all"}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-4 h-4 text-green-600"
                        />
                        <span className="text-sm text-gray-600">All Categories</span>
                    </label>
                    {Object.entries(categoryNames).map(([value, label]) => (
                        <label key={value} className="flex items-center gap-2 cursor-pointer py-1">
                            <input
                                type="radio"
                                name="category"
                                value={value}
                                checked={selectedCategory === value}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-4 h-4 text-green-600"
                            />
                            <span className="text-sm text-gray-600">{label}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* City Filter */}
            {cities.length > 0 && (
                <div className="mb-4 lg:mb-0">
                    <p className="text-sm font-medium text-gray-700 mb-2">City</p>
                    <select
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        className="w-full p-2 border rounded-md text-sm"
                        aria-label="Filter by city"
                    >
                        <option value="all">All Cities</option>
                        {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>
                </div>
            )}

            {/* Results Count - Desktop only */}
            <div className="hidden lg:block mt-6 pt-4 border-t">
                <p className="text-sm text-gray-600">
                    <span className="font-semibold text-green-600">{activeTab === 'ongoing' ? recurringEvents.length : filteredEvents.length}</span> events found
                </p>
            </div>
        </>
    );

    return (
        <>
            <Helmet>
                <title>Autism Events Calendar | Sensory-Friendly Events in Florida</title>
                <meta name="description" content={`Find ${upcomingCount}+ autism events in Florida. Sensory-friendly activities, support groups, educational workshops, and community gatherings for families affected by autism.`} />
                <meta name="keywords" content="autism events Florida, sensory friendly events, autism support groups, autism community events, autism workshops, autism fundraisers, autism family events, special needs events Florida" />
                <link rel="canonical" href="https://floridaautismservices.com/events" />
                
                {/* Open Graph */}
                <meta property="og:title" content="Autism Events Calendar | Florida Autism Services" />
                <meta property="og:description" content={`Discover ${upcomingCount}+ upcoming autism events across Florida. Find sensory-friendly activities, support groups, and community gatherings near you.`} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://floridaautismservices.com/events" />
                <meta property="og:site_name" content="Florida Autism Services Directory" />
                
                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Autism Events Calendar | Florida" />
                <meta name="twitter:description" content={`Find ${upcomingCount}+ autism events in Florida. Sensory-friendly activities and support groups.`} />
                
                {/* Structured Data */}
                <script type="application/ld+json">
                    {JSON.stringify(eventsSchema)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
            </Helmet>

            <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-8 sm:pb-12">
                {/* Header - Mobile optimized */}
                <header className="relative bg-gradient-to-r from-green-600 to-blue-600 text-white py-8 sm:py-10 lg:py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0" role="img" aria-label="Calendar icon">
                                <Calendar className="w-5 h-5 sm:w-8 sm:h-8" />
                            </div>
                            <div className="min-w-0">
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Events Calendar</h1>
                                <p className="text-base sm:text-lg lg:text-xl text-green-50 truncate sm:whitespace-normal">
                                    <span className="hidden sm:inline">Sensory-friendly events and community gatherings across Florida</span>
                                    <span className="sm:hidden">Sensory-friendly events in Florida</span>
                                </p>
                            </div>
                        </div>
                        <NewsletterSignup variant="header" />
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                    {/* Mobile Filter Toggle & View Toggle */}
                    <div className="mb-4 sm:mb-6 flex gap-2 justify-between sm:justify-start">
                        <Button
                            variant="outline"
                            onClick={() => setShowFilters(!showFilters)}
                            className="lg:hidden flex-1 sm:flex-none"
                        >
                            <Filter className="w-4 h-4 mr-2" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="ml-2 bg-teal-600 text-white text-xs px-2 py-0.5 rounded-full">
                                    {activeFilterCount}
                                </span>
                            )}
                            <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                        </Button>

                        <div className="flex gap-2">
                            <Button
                                variant={viewMode === 'list' ? 'default' : 'outline'}
                                onClick={() => setViewMode('list')}
                                className={viewMode === 'list' ? 'bg-teal-600 hover:bg-teal-700' : ''}
                                size="default"
                            >
                                <List className="w-4 h-4 sm:mr-2" />
                                <span className="hidden sm:inline">List</span>
                            </Button>
                            {/* Map view applies to dated events only */}
                            {activeTab === 'upcoming' && (
                                <Button
                                    variant={viewMode === 'map' ? 'default' : 'outline'}
                                    onClick={() => setViewMode('map')}
                                    className={viewMode === 'map' ? 'bg-teal-600 hover:bg-teal-700' : ''}
                                    size="default"
                                >
                                    <Map className="w-4 h-4 sm:mr-2" />
                                    <span className="hidden sm:inline">Map</span>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Mobile Filter Panel */}
                    {showFilters && (
                        <div className="lg:hidden mb-4 sm:mb-6">
                            <Card className="border-none shadow-lg">
                                <CardContent className="p-4 sm:p-6">
                                    {filterContent}
                                    <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                        <p className="text-sm text-gray-600">
                                            <span className="font-semibold text-green-600">{activeTab === 'ongoing' ? recurringEvents.length : filteredEvents.length}</span> events
                                        </p>
                                        <Button
                                            onClick={() => setShowFilters(false)}
                                            className="bg-green-600 hover:bg-green-700"
                                        >
                                            Show Results
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    <div className="flex gap-6 lg:gap-8">
                        {/* LEFT SIDEBAR FILTERS - Desktop only */}
                        <aside className="hidden lg:block w-64 flex-shrink-0" aria-label="Event filters">
                            <Card className="border-none shadow-lg sticky top-8">
                                <CardContent className="p-6">
                                    {filterContent}
                                </CardContent>
                            </Card>
                        </aside>

                        {/* MAIN CONTENT */}
                        <section className="flex-1 min-w-0" aria-label="Events listing">
                            {/* Upcoming Events / Ongoing Programs toggle */}
                            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-6">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('upcoming')}
                                    aria-pressed={activeTab === 'upcoming'}
                                    className={`flex items-center justify-center gap-2 min-h-[3rem] px-3 py-3 rounded-lg text-base sm:text-lg font-semibold transition-colors ${
                                        activeTab === 'upcoming'
                                            ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg'
                                            : 'bg-white text-gray-600 border border-gray-200 shadow hover:bg-gray-50'
                                    }`}
                                >
                                    <Calendar className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                                    <span className="hidden sm:inline">Upcoming Events</span>
                                    <span className="sm:hidden">Upcoming</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setActiveTab('ongoing'); setViewMode('list'); }}
                                    aria-pressed={activeTab === 'ongoing'}
                                    className={`flex items-center justify-center gap-2 min-h-[3rem] px-3 py-3 rounded-lg text-base sm:text-lg font-semibold transition-colors ${
                                        activeTab === 'ongoing'
                                            ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg'
                                            : 'bg-white text-gray-600 border border-gray-200 shadow hover:bg-gray-50'
                                    }`}
                                >
                                    <Repeat className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                                    <span className="hidden sm:inline">Ongoing Programs ({recurringEvents.length})</span>
                                    <span className="sm:hidden">Ongoing ({recurringEvents.length})</span>
                                </button>
                            </div>

                            {isLoading ? (
                                <div className="text-center py-12">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto" />
                                    <p className="mt-4 text-gray-600">Loading events...</p>
                                </div>
                            ) : (activeTab === 'upcoming' ? filteredEvents.length === 0 : recurringEvents.length === 0) ? (
                                <Card className="border-none shadow-lg">
                                    <CardContent className="py-8 sm:py-12 text-center">
                                        <Calendar className="w-12 sm:w-16 h-12 sm:h-16 text-gray-300 mx-auto mb-4" />
                                        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                                            No events found
                                        </h2>
                                        <p className="text-gray-600 text-sm sm:text-base">
                                            Try adjusting your filters or search term
                                        </p>
                                    </CardContent>
                                </Card>
                            ) : activeTab === 'upcoming' && viewMode === 'map' ? (
                                // MAP VIEW
                                <div className="space-y-4">
                                    {MapComponent ? (
                                        <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-lg">
                                            <MapComponent.MapContainer
                                                center={[27.9944024, -81.7602544]}
                                                zoom={7}
                                                className="h-full w-full"
                                            >
                                                <MapComponent.TileLayer
                                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                                />
                                                {filteredEvents
                                                    .filter(event => event.latitude && event.longitude)
                                                    .map((event) => {
                                                        const isPast = event.date < today;
                                                        return (
                                                            <MapComponent.Marker
                                                                key={event.id}
                                                                position={[event.latitude!, event.longitude!]}
                                                            >
                                                                <MapComponent.Popup>
                                                                    <div className="min-w-[200px] max-w-[280px]">
                                                                        <Badge className={`${categoryColors[event.category as EventCategory] || categoryColors.other} border text-xs mb-2`}>
                                                                            {formatCategory(event.category)}
                                                                        </Badge>
                                                                        {event.slug ? (
                                                                            <Link to={`/events/${event.slug}`} className="block">
                                                                                <h3 className="font-bold text-gray-900 hover:text-green-600 mb-1">
                                                                                    {event.title}
                                                                                </h3>
                                                                            </Link>
                                                                        ) : (
                                                                            <h3 className="font-bold text-gray-900 mb-1">
                                                                                {event.title}
                                                                            </h3>
                                                                        )}
                                                                        <p className="text-sm text-gray-600 mb-1">
                                                                            <Calendar className="w-3 h-3 inline mr-1" />
                                                                            {format(new Date(event.date + 'T12:00:00'), 'MMM d, yyyy')}
                                                                            {event.time && ` at ${event.time}`}
                                                                        </p>
                                                                        {event.venue_name && (
                                                                            <p className="text-sm text-gray-600 mb-2">
                                                                                <MapPin className="w-3 h-3 inline mr-1" />
                                                                                {event.venue_name}, {event.city}
                                                                            </p>
                                                                        )}
                                                                        {isPast ? (
                                                                            <Badge variant="outline" className="text-xs">Past Event</Badge>
                                                                        ) : event.registration_url ? (
                                                                            <a
                                                                                href={event.registration_url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="inline-block text-sm text-green-600 hover:text-green-700 font-medium"
                                                                            >
                                                                                View Details →
                                                                            </a>
                                                                        ) : null}
                                                                    </div>
                                                                </MapComponent.Popup>
                                                            </MapComponent.Marker>
                                                        );
                                                    })}
                                            </MapComponent.MapContainer>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center h-[400px] bg-gray-100 rounded-lg">
                                            <div className="text-center">
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2" />
                                                <p className="text-gray-600">Loading map...</p>
                                            </div>
                                        </div>
                                    )}
                                    {filteredEvents.filter(e => e.latitude && e.longitude).length === 0 && (
                                        <Card className="border-none shadow-lg">
                                            <CardContent className="py-6 text-center">
                                                <MapPin className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                                                <p className="text-gray-600">No events with location data available for map view.</p>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => setViewMode('list')}
                                                    className="mt-3"
                                                >
                                                    Switch to List View
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    )}
                                </div>
                            ) : (
                                // LIST VIEW
                                <div className="space-y-6 sm:space-y-10">
                                    {activeTab === 'ongoing' && (
                                        <div>
                                            <p className="text-sm text-gray-600 mb-4">
                                                Regularly scheduled sensory-friendly and community programs across Florida.
                                            </p>
                                            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 sm:p-4 mb-4">
                                                <p className="text-sm text-gray-700">
                                                    Recurring event schedules sometimes change without notice, and venues may skip holidays. Please check the event's own website for current dates and details before you go.
                                                </p>
                                            </div>
                                                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                                                    {recurringEvents.map((event) => (
                                                        <article key={event.id}>
                                                            <Card className="border-none shadow-lg h-full hover:shadow-xl transition-shadow group">
                                                                <CardContent className="p-4 sm:p-6">
                                                                    {/* Category & Registration badges */}
                                                                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
                                                                        <Badge className={`${categoryColors[event.category as EventCategory] || categoryColors.other} border text-xs`}>
                                                                            {formatCategory(event.category)}
                                                                        </Badge>

                                                                        {event.verified === true && <EventVerificationBadge accommodations_verified={event.accommodations_verified} />}

                                                                        <Badge
                                                                            variant="outline"
                                                                            className={`text-xs ${(() => {
                                                                                const regText = (event.registration_required || '').toString().trim();
                                                                                if (!regText) return 'bg-gray-50 text-gray-700 border-gray-300';
                                                                                if (regText.toLowerCase().includes('no')) return 'bg-green-50 text-green-700 border-green-300';
                                                                                return 'bg-blue-50 text-blue-700 border-blue-300';
                                                                            })()}`}
                                                                        >
                                                                            {(() => {
                                                                                const regText = (event.registration_required || '').toString().trim();

                                                                                if (!regText) return 'Registration info not available';
                                                                                if (regText.toLowerCase().includes('no')) return 'Walk-ins Welcome';

                                                                                // Remove "YES - " or "YES" prefix
                                                                                const cleaned = regText.replace(/^YES\s*-?\s*/i, '').trim();

                                                                                // If cleaning removed everything, show generic text
                                                                                return cleaned || 'Registration Required';
                                                                            })()}
                                                                        </Badge>
                                                                    </div>

                                                                    {event.slug ? (
                                                                        <Link to={`/events/${event.slug}`}>
                                                                            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-green-600 transition-colors cursor-pointer line-clamp-2">
                                                                                {event.title}
                                                                            </h3>
                                                                        </Link>
                                                                    ) : (
                                                                        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-2">
                                                                            {event.title}
                                                                        </h3>
                                                                    )}

                                                                    <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 text-sm text-gray-600">
                                                                        {event.recurrence_pattern && (
                                                                            <div className="flex items-center gap-2">
                                                                                <Calendar className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                                <span className="sm:truncate">{event.recurrence_pattern}</span>
                                                                            </div>
                                                                        )}
                                                                        {event.time && (
                                                                            <div className="flex items-center gap-2">
                                                                                <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                                <span>{event.time}</span>
                                                                            </div>
                                                                        )}
                                                                        <div className="flex items-center gap-2">
                                                                            <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                            <span className="sm:truncate">{event.venue_name ? `${event.venue_name}, ${event.city}` : event.city}</span>
                                                                        </div>
                                                                    </div>

                                                                    {event.description && (
                                                                        <p className="text-sm text-gray-700 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                                                                            {event.description}
                                                                        </p>
                                                                    )}

                                                                    {event.age_groups && event.age_groups.length > 0 && (
                                                                        <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                                                            <Users className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                                                                            <div className="flex flex-wrap gap-1">
                                                                                {event.age_groups.map((age: string, idx: number) => (
                                                                                    <Badge key={idx} variant="secondary" className="text-xs">
                                                                                        {formatAgeGroup(age)}
                                                                                    </Badge>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {!event.registration_required || event.registration_required.toLowerCase().includes('no') ? (
                                                                        // Walk-ins or no registration info
                                                                        event.registration_url ? (
                                                                            <a
                                                                                href={event.registration_url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="block"
                                                                            >
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                    <ExternalLink className="w-4 h-4 ml-2" />
                                                                                </Button>
                                                                            </a>
                                                                        ) : event.slug ? (
                                                                            <Link to={`/events/${event.slug}`} className="block">
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                </Button>
                                                                            </Link>
                                                                        ) : null
                                                                    ) : (
                                                                        // Registration IS required
                                                                        event.registration_url ? (
                                                                            <a
                                                                                href={event.registration_url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="block"
                                                                            >
                                                                                <Button className="w-full h-10 sm:h-9 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                                                                                    Register Now
                                                                                    <ExternalLink className="w-4 h-4 ml-2" />
                                                                                </Button>
                                                                            </a>
                                                                        ) : event.organizer_email ? (
                                                                            <div className="space-y-2">
                                                                                <a href={`mailto:${event.organizer_email}`}>
                                                                                    <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                        Contact for Info
                                                                                    </Button>
                                                                                </a>
                                                                                {event.slug && (
                                                                                    <Link to={`/events/${event.slug}`} className="block">
                                                                                        <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                            <span className="hidden sm:inline">View Event Details</span>
                                                                                            <span className="sm:hidden">View Details</span>
                                                                                        </Button>
                                                                                    </Link>
                                                                                )}
                                                                            </div>
                                                                        ) : event.slug ? (
                                                                            <Link to={`/events/${event.slug}`} className="block">
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                </Button>
                                                                            </Link>
                                                                        ) : null
                                                                    )}
                                                                </CardContent>
                                                            </Card>
                                                        </article>
                                                    ))}
                                                </div>
                                        </div>
                                    )}
                                    {activeTab === 'upcoming' && Object.entries(groupedEvents).map(([month, monthEvents]) => (
                                        <div key={month}>
                                            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                                                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                                                {month}
                                            </h2>
                                            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                                                {monthEvents.map((event) => {
                                                    const isPast = event.date < today;
                                                    return (
                                                        <article key={event.id}>
                                                            <Card className={`border-none shadow-lg h-full ${isPast ? 'opacity-60' : ''} hover:shadow-xl transition-shadow group`}>
                                                                <CardContent className="p-4 sm:p-6">
                                                                    {/* Category & Registration badges */}
                                                                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
                                                                        <Badge className={`${categoryColors[event.category as EventCategory] || categoryColors.other} border text-xs`}>
                                                                            {formatCategory(event.category)}
                                                                        </Badge>

                                                                        {event.verified === true && <EventVerificationBadge accommodations_verified={event.accommodations_verified} />}

                                                                        <Badge
                                                                            variant="outline"
                                                                            className={`text-xs ${(() => {
                                                                                const regText = (event.registration_required || '').toString().trim();
                                                                                if (!regText) return 'bg-gray-50 text-gray-700 border-gray-300';
                                                                                if (regText.toLowerCase().includes('no')) return 'bg-green-50 text-green-700 border-green-300';
                                                                                return 'bg-blue-50 text-blue-700 border-blue-300';
                                                                            })()}`}
                                                                        >
                                                                            {(() => {
                                                                                const regText = (event.registration_required || '').toString().trim();

                                                                                if (!regText) return 'Registration info not available';
                                                                                if (regText.toLowerCase().includes('no')) return 'Walk-ins Welcome';

                                                                                // Remove "YES - " or "YES" prefix
                                                                                const cleaned = regText.replace(/^YES\s*-?\s*/i, '').trim();

                                                                                // If cleaning removed everything, show generic text
                                                                                return cleaned || 'Registration Required';
                                                                            })()}
                                                                        </Badge>
                                                                    </div>

                                                                    {event.slug ? (
                                                                        <Link to={`/events/${event.slug}`}>
                                                                            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-green-600 transition-colors cursor-pointer line-clamp-2">
                                                                                {event.title}
                                                                            </h3>
                                                                        </Link>
                                                                    ) : (
                                                                        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-2">
                                                                            {event.title}
                                                                        </h3>
                                                                    )}

                                                                    <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 text-sm text-gray-600">
                                                                        <div className="flex items-center gap-2">
                                                                            <Calendar className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                            <time dateTime={event.date} className="sm:truncate">
                                                                                <span className="hidden sm:inline">{format(new Date(event.date + 'T12:00:00'), 'EEEE, MMMM d, yyyy')}</span>
                                                                                <span className="sm:hidden">{format(new Date(event.date + 'T12:00:00'), 'EEE, MMM d, yyyy')}</span>
                                                                            </time>
                                                                        </div>
                                                                        {event.time && (
                                                                            <div className="flex items-center gap-2">
                                                                                <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                                <span>{event.time}</span>
                                                                            </div>
                                                                        )}
                                                                        <div className="flex items-center gap-2">
                                                                            <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                                                            <span className="sm:truncate">{event.venue_name ? `${event.venue_name}, ${event.city}` : event.city}</span>
                                                                        </div>
                                                                    </div>

                                                                    {event.description && (
                                                                        <p className="text-sm text-gray-700 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
                                                                            {event.description}
                                                                        </p>
                                                                    )}

                                                                    {event.age_groups && event.age_groups.length > 0 && (
                                                                        <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                                                            <Users className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                                                                            <div className="flex flex-wrap gap-1">
                                                                                {event.age_groups.map((age: string, idx: number) => (
                                                                                    <Badge key={idx} variant="secondary" className="text-xs">
                                                                                        {formatAgeGroup(age)}
                                                                                    </Badge>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {isPast ? (
                                                                        <Badge variant="outline" className="w-full justify-center">
                                                                            Past Event
                                                                        </Badge>
                                                                    ) : !event.registration_required || event.registration_required.toLowerCase().includes('no') ? (
                                                                        // Walk-ins or no registration info
                                                                        event.registration_url ? (
                                                                            <a
                                                                                href={event.registration_url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="block"
                                                                            >
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                    <ExternalLink className="w-4 h-4 ml-2" />
                                                                                </Button>
                                                                            </a>
                                                                        ) : event.slug ? (
                                                                            <Link to={`/events/${event.slug}`} className="block">
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                </Button>
                                                                            </Link>
                                                                        ) : null
                                                                    ) : (
                                                                        // Registration IS required
                                                                        event.registration_url ? (
                                                                            <a
                                                                                href={event.registration_url}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="block"
                                                                            >
                                                                                <Button className="w-full h-10 sm:h-9 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                                                                                    Register Now
                                                                                    <ExternalLink className="w-4 h-4 ml-2" />
                                                                                </Button>
                                                                            </a>
                                                                        ) : event.organizer_email ? (
                                                                            <div className="space-y-2">
                                                                                <a href={`mailto:${event.organizer_email}`}>
                                                                                    <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                        Contact for Info
                                                                                    </Button>
                                                                                </a>
                                                                                {event.slug && (
                                                                                    <Link to={`/events/${event.slug}`} className="block">
                                                                                        <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                            <span className="hidden sm:inline">View Event Details</span>
                                                                                            <span className="sm:hidden">View Details</span>
                                                                                        </Button>
                                                                                    </Link>
                                                                                )}
                                                                            </div>
                                                                        ) : event.slug ? (
                                                                            <Link to={`/events/${event.slug}`} className="block">
                                                                                <Button variant="outline" className="w-full h-10 sm:h-9">
                                                                                    <span className="hidden sm:inline">View Event Details</span>
                                                                                    <span className="sm:hidden">View Details</span>
                                                                                </Button>
                                                                            </Link>
                                                                        ) : null
                                                                    )}
                                                                </CardContent>
                                                            </Card>
                                                        </article>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                </main>
            </div>
        </>
    );
}