import { useState } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const BookingPage = () => {
  const [match, params] = useRoute("/booking/:vehicleId");
  const vehicleId = params?.vehicleId;

  const [formData, setFormData] = useState({
    userEmail: "",
    pickupLocation: "",
    dropLocation: "",
    distanceInKm: "",
    tripStart: "",
    tripEnd: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!vehicleId) {
      alert("Vehicle ID not found. Please go back and select a vehicle.");
      return;
    }

    if (!formData.tripStart || !formData.tripEnd) {
      alert("Please select both start and end date/time for the trip.");
      return;
    }

    const startDate = new Date(formData.tripStart);
    const endDate = new Date(formData.tripEnd);

    if (endDate <= startDate) {
      alert("End date/time must be after start date/time.");
      return;
    }

    setLoading(true);

    const distance = parseFloat(formData.distanceInKm);
    const totalCost = distance * 100; // ₹100 per km

    const bookingData = {
      userEmail: formData.userEmail,
      vehicleId: parseInt(vehicleId),
      pickupLocation: formData.pickupLocation,
      dropLocation: formData.dropLocation,
      distanceInKm: distance,
      totalCost: totalCost,
      tripStart: formData.tripStart,
      tripEnd: formData.tripEnd,
      paid: false,
      confirmed: false,
    };

    try {
      const response = await fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const message = await response.text(); // ✅ get message text directly

      if (!response.ok) {
        alert("⚠️ This Vehicle is already booked for the selected dates.Look for another vehicle.");
        return;
      }

      const result = JSON.parse(message);
      alert(`✅ Booking Successful! Total Cost: ₹${result.totalCost}`);
      window.location.href = "/";
    } catch (error) {
      console.error("Booking Error:", error);
      alert("⚠️ Could not complete booking. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 mt-16 flex justify-center bg-gray-50 min-h-screen">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          TransportEase - A Vehicle Booking System
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* User Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              User Email
            </label>
            <Input
              type="email"
              name="userEmail"
              value={formData.userEmail}
              onChange={handleChange}
              required
            />
          </div>

          {/* Pickup Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Pickup Location
            </label>
            <Input
              type="text"
              name="pickupLocation"
              value={formData.pickupLocation}
              onChange={handleChange}
              required
            />
          </div>

          {/* Drop Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Drop Location
            </label>
            <Input
              type="text"
              name="dropLocation"
              value={formData.dropLocation}
              onChange={handleChange}
              required
            />
          </div>

          {/* Distance */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Distance (in km)
            </label>
            <Input
              type="number"
              name="distanceInKm"
              value={formData.distanceInKm}
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          {/* Trip Start Date & Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Trip Start Date & Time
            </label>
            <Input
              type="datetime-local"
              name="tripStart"
              value={formData.tripStart}
              onChange={handleChange}
              required
            />
          </div>

          {/* Trip End Date & Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Trip End Date & Time
            </label>
            <Input
              type="datetime-local"
              name="tripEnd"
              value={formData.tripEnd}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white hover:bg-blue-700 transition-all duration-300"
          >
            {loading ? "Booking..." : "Confirm Booking"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default BookingPage;
