import React, { useState } from "react";
import { MapPin, Navigation, Search, Loader2, X } from "lucide-react";
import { useLocation } from "../context/LocationContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const LocationModal = () => {
  const { isLocationModalOpen, updateLocation, closeLocationModal, location } =
    useLocation();
  const [isDetecting, setIsDetecting] = useState(false);
  const [manualLocation, setManualLocation] = useState("");
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Auto-detect location using browser Geolocation API
  const detectLocation = async () => {
    setIsDetecting(true);
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse geocoding using OpenStreetMap Nominatim API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          );
          const data = await response.json();

          const locationData = {
            area:
              data.address.suburb ||
              data.address.neighbourhood ||
              data.address.road ||
              "Your Area",
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "Jabalpur",
            state: data.address.state || "Madhya Pradesh",
            country: data.address.country || "India",
            coordinates: { latitude, longitude },
          };

          updateLocation(locationData);
          setIsDetecting(false);
        } catch {
          setError(
            "Failed to fetch location details. Please try manual entry."
          );
          setIsDetecting(false);
        }
      },
      () => {
        setError("Unable to retrieve your location. Please enter manually.");
        setIsDetecting(false);
      }
    );
  };

  // Handle manual location input
  const handleManualSubmit = (selectedLocation = null) => {
    const locationText = selectedLocation || manualLocation;
    if (locationText.trim()) {
      // Parse location string
      const parts = locationText.split(",").map((s) => s.trim());
      const locationData = {
        area: parts[0] || locationText,
        city: parts[1] || "Jabalpur",
        state: parts[2] || "Madhya Pradesh",
        country: "India",
        coordinates: null,
      };
      updateLocation(locationData);
      setManualLocation("");
      setSuggestions([]);
    } else {
      setError("Please enter a valid location");
    }
  };

  // Mock autocomplete suggestions
  const handleInputChange = (e) => {
    const value = e.target.value;
    setManualLocation(value);
    setError("");

    if (value.length > 2) {
      // Mock suggestions - in production, use a geocoding API
      const mockSuggestions = [
        "Napier Town, Jabalpur, Madhya Pradesh",
        "Civil Lines, Jabalpur, Madhya Pradesh",
        "Gorakhpur, Jabalpur, Madhya Pradesh",
        "Russell Chowk, Jabalpur, Madhya Pradesh",
        "Vijay Nagar, Jabalpur, Madhya Pradesh",
      ].filter((s) => s.toLowerCase().includes(value.toLowerCase()));
      setSuggestions(mockSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  if (!isLocationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={location ? closeLocationModal : undefined}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 animate-in slide-in-from-bottom-10 duration-300">
        {/* Close button - only show if location is already set */}
        {location && (
          <button
            onClick={closeLocationModal}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-teal-100 p-4 rounded-full">
            <MapPin className="w-10 h-10 text-teal-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Select Your Location
        </h2>
        <p className="text-gray-600 text-center mb-8">
          We need your location to show available services
        </p>

        {/* Auto-detect button */}
        <Button
          onClick={detectLocation}
          disabled={isDetecting}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white mb-4 h-12 text-base font-medium transition-all duration-200 hover:scale-[1.02]"
        >
          {isDetecting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Detecting Location...
            </>
          ) : (
            <>
              <Navigation className="w-5 h-5 mr-2" />
              Detect My Location
            </>
          )}
        </Button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-300" />
          <span className="px-4 text-sm text-gray-500">OR</span>
          <div className="flex-1 border-t border-gray-300" />
        </div>

        {/* Manual input */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Enter your area, city..."
              value={manualLocation}
              onChange={handleInputChange}
              onKeyPress={(e) => e.key === "Enter" && handleManualSubmit()}
              className="pl-10 h-12 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
            />
          </div>

          {/* Suggestions dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleManualSubmit(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-teal-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-teal-600 mr-3 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{suggestion}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {manualLocation && (
          <Button
            onClick={() => handleManualSubmit()}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-4 h-12 transition-all duration-200 hover:scale-[1.02]"
          >
            Confirm Location
          </Button>
        )}

        {/* Error message */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600 text-center">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationModal;