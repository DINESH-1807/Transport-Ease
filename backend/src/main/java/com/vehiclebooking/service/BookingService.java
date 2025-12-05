package com.vehiclebooking.service;

import com.vehiclebooking.model.Booking;
import com.vehiclebooking.model.Vehicle;
import com.vehiclebooking.repository.BookingRepository;
import com.vehiclebooking.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final VehicleRepository vehicleRepository;
    private final EmailService emailService;

    public Booking createBooking(Booking booking) {
        System.out.println("🚀 createBooking() called for: " + booking.getUserEmail());

        if (booking.getUserEmail() == null || booking.getUserEmail().isEmpty()) {
            throw new IllegalArgumentException("User email is required.");
        }

        if (booking.getTripStart() == null || booking.getTripEnd() == null) {
            throw new IllegalArgumentException("Trip start and end dates are required.");
        }

        Vehicle vehicle = vehicleRepository.findById(booking.getVehicleId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Vehicle not found with ID: " + booking.getVehicleId()));

        double ratePerKm = vehicle.getRatePerKm();

        // ✅ Overlap validation
        boolean overlapExists = bookingRepository.existsOverlappingBooking(
                booking.getVehicleId(),
                booking.getTripStart(),
                booking.getTripEnd()
        );

        if (overlapExists) {
            throw new IllegalArgumentException("❌ This vehicle is already booked for the selected dates.");
        }

        // ✅ Calculate cost
        double totalCost = booking.getDistanceInKm() * ratePerKm;
        Duration duration = Duration.between(booking.getTripStart(), booking.getTripEnd());
        long totalDays = Math.max(1, duration.toDays());
        double waitingCharge = totalDays * 1000.0; // ₹1000/day
        totalCost += waitingCharge;

        booking.setTotalCost(totalCost);
        booking.setConfirmed(true);
        booking.setPaid(false);

        Booking savedBooking = bookingRepository.save(booking);

        // ✅ Send confirmation email
        sendBookingConfirmationEmail(savedBooking, vehicle, ratePerKm, waitingCharge);

        return savedBooking;
    }

    private void sendBookingConfirmationEmail(Booking booking, Vehicle vehicle, Double ratePerKm, Double waitingCharge) {
        double distance = booking.getDistanceInKm() != null ? booking.getDistanceInKm() : 0.0;
        double rate = ratePerKm != null ? ratePerKm : 0.0;
        double waiting = waitingCharge != null ? waitingCharge : 0.0;
        double total = booking.getTotalCost() != 0 ? booking.getTotalCost() : 0.0;

        String subject = "Your Vehicle Booking Confirmation";
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");

        String tripStartFormatted = booking.getTripStart() != null
                ? booking.getTripStart().format(formatter)
                : "Not specified";
        String tripEndFormatted = booking.getTripEnd() != null
                ? booking.getTripEnd().format(formatter)
                : "Not specified";

        // ✅ Email body (without image)
        String htmlBody = String.format("""
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;
                            border: 1px solid #e2e2e2; border-radius: 10px; padding: 20px;">
                    <h2 style="text-align: center; color: #1a73e8;">🚗 TransportEase : Vehicle Booking Confirmation</h2>
                    <p>Hello <b>%s</b>,</p>
                    <p>Your booking has been successfully confirmed!</p>

                    <p style="font-weight: bold; text-align: center; margin: 10px 0;">%s (%s)</p>

                    <table style="width:100%%; border-collapse: collapse; margin-top: 10px;">
                        <tr><td><b>Pickup Location:</b></td><td>%s</td></tr>
                        <tr style="background-color: #f9f9f9;"><td><b>Drop Location:</b></td><td>%s</td></tr>
                        <tr><td><b>Trip Start:</b></td><td>%s</td></tr>
                        <tr style="background-color: #f9f9f9;"><td><b>Trip End:</b></td><td>%s</td></tr>
                        <tr><td><b>Distance:</b></td><td>%.2f km</td></tr>
                        <tr style="background-color: #f9f9f9;"><td><b>Rate per km:</b></td><td>₹%.2f</td></tr>
                        <tr><td><b>Waiting Charge:</b></td><td>₹%.2f</td></tr>
                        <tr style="background-color: #f9f9f9;"><td><b>Total Cost:</b></td><td style="color:#1a73e8; font-weight:bold;">₹%.2f</td></tr>
                    </table>

                    <p style="margin-top: 20px;">Thank you for booking with <b>TransportEase</b>!<br>
                    We wish you a pleasant journey 🚙</p>
                    <hr style="margin: 30px 0;">
                    <p style="font-size: 13px; color: #777; text-align: center;">
                        © 2025 TransportEase. All rights reserved.
                    </p>
                </div>
                """,
                booking.getUserEmail(),
                vehicle.getName(),
                vehicle.getType(),
                booking.getPickupLocation(),
                booking.getDropLocation(),
                tripStartFormatted,
                tripEndFormatted,
                distance,
                rate,
                waiting,
                total
        );

        try {
            emailService.sendBookingConfirmation(booking.getUserEmail(), subject, htmlBody);
            System.out.println("✅ Booking confirmation email sent to: " + booking.getUserEmail());
        } catch (Exception e) {
            System.err.println("⚠️ Failed to send email: " + e.getMessage());
        }
    }

    public Booking payForBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found with ID: " + bookingId));
        booking.setPaid(true);
        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(String email) {
        return bookingRepository.findByUserEmail(email);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}
