package com.vehiclebooking.controller;

import com.vehiclebooking.model.Vehicle;
import com.vehiclebooking.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.Base64;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5000")
@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    // ✅ Add new vehicle (with image)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> addVehicle(
            @RequestPart("name") String name,
            @RequestPart("type") String type,
            @RequestPart("city") String city,
            @RequestPart("capacity") String capacity,
            @RequestPart("ratePerKm") String ratePerKm,
            @RequestPart("available") String available,
            @RequestPart("ownerEmail") String ownerEmail,
            @RequestPart(value = "vehicleImage", required = false) MultipartFile vehicleImage
    ) {
        try {
            Vehicle vehicle = new Vehicle();
            vehicle.setName(name);
            vehicle.setType(type);
            vehicle.setCity(city);
            vehicle.setCapacity(Integer.parseInt(capacity));
            vehicle.setRatePerKm(Double.parseDouble(ratePerKm));
            vehicle.setAvailable(Boolean.parseBoolean(available));
            vehicle.setOwnerEmail(ownerEmail);

            if (vehicleImage != null && !vehicleImage.isEmpty()) {
                String mimeType = vehicleImage.getContentType();
                byte[] bytes = vehicleImage.getBytes();
                String base64Image = Base64.getEncoder().encodeToString(bytes);
                String prefixedImage = "data:" + mimeType + ";base64," + base64Image;
                vehicle.setPicture(prefixedImage);
            }

            return ResponseEntity.ok(vehicleService.addVehicle(vehicle));
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("❌ Image upload error: " + e.getMessage());
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body("❌ Invalid capacity or ratePerKm format.");
        }
    }

    // ✅ Fetch all vehicles
    @GetMapping
    public ResponseEntity<List<Vehicle>> getAllVehicles() {
        return ResponseEntity.ok(vehicleService.getAllVehicles());
    }

    // ✅ Fetch available vehicles by city and date
    @GetMapping("/available")
public ResponseEntity<?> getAvailableVehiclesByCityAndDate(
        @RequestParam String city,
        @RequestParam String start,
        @RequestParam String end
) {
    try {
        LocalDateTime startDate = LocalDateTime.parse(start);
        LocalDateTime endDate = LocalDateTime.parse(end);

        if (endDate.isBefore(startDate)) {
            return ResponseEntity.badRequest().body("❌ End date cannot be before start date.");
        }

        System.out.println("\n🌆 Requesting available vehicles:");
        System.out.println("   City: " + city);
        System.out.println("   Start: " + startDate);
        System.out.println("   End: " + endDate);

        // ✅ Call the correct service (this triggers the native query)
        List<Vehicle> availableVehicles =
                vehicleService.getAvailableVehiclesByCityAndDate(city, startDate, endDate);

        if (availableVehicles.isEmpty()) {
            System.out.println("⚠️ No vehicles available in this range.");
        } else {
            System.out.println("✅ Vehicles available: " + availableVehicles.size());
        }

        return ResponseEntity.ok(availableVehicles);

    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError()
                .body("⚠️ Error while fetching vehicles: " + e.getMessage());
    }
}
}
