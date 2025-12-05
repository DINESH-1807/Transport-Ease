package com.vehiclebooking.service;

import com.vehiclebooking.model.Booking;
import com.vehiclebooking.model.Vehicle;
import com.vehiclebooking.repository.BookingRepository;
import com.vehiclebooking.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final BookingRepository bookingRepository;

    // ------------------- VEHICLE CRUD ------------------------

    public Vehicle addVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public List<Vehicle> getAvailableVehiclesByCity(String city) {
        return vehicleRepository.findByCityIgnoreCaseAndAvailableTrue(city);
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }

    // ------------------- DATE-BASED AVAILABILITY ------------------------

    /**
     * ✅ Returns vehicles that are NOT booked within the given range.
     * Uses native SQL to ensure PostgreSQL date filtering works perfectly.
     */
   public List<Vehicle> getAvailableVehiclesByCityAndDate(String city, LocalDateTime tripStart, LocalDateTime tripEnd) {
    System.out.println("📅 Checking vehicles for city=" + city +
            ", start=" + tripStart + ", end=" + tripEnd);

    if (tripStart == null || tripEnd == null) {
        throw new IllegalArgumentException("Trip dates must be provided.");
    }

    List<Vehicle> availableVehicles =
            vehicleRepository.findAvailableVehiclesFlexible(city, tripStart, tripEnd);

    System.out.println("✅ Found " + availableVehicles.size() + " available vehicles.");
    return availableVehicles;
}



    // ------------------- HELPER METHODS ------------------------

    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + id));
    }

    // ------------------- OWNER METHODS ------------------------

    public List<Vehicle> getVehiclesByOwner(String ownerEmail) {
        return vehicleRepository.findByOwnerEmail(ownerEmail);
    }

    public Vehicle updateVehicle(Long id, Vehicle vehicle) {
        Vehicle existing = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        existing.setName(vehicle.getName());
        existing.setType(vehicle.getType());
        existing.setCapacity(vehicle.getCapacity());
        existing.setRatePerKm(vehicle.getRatePerKm());
        existing.setAvailable(vehicle.isAvailable());
        return vehicleRepository.save(existing);
    }

    public void deleteVehicleByOwner(Long id, String ownerEmail) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        if (!vehicle.getOwnerEmail().equals(ownerEmail)) {
            throw new RuntimeException("Not authorized to delete this vehicle");
        }
        vehicleRepository.delete(vehicle);
    }
}
