package com.travel_platform.travel_platform.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Entity
@Table(name = "flight_trip")
public class FlightTrip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int flightTripId;

    @NotEmpty(message = "origin must not be empty")
    private String origin;

    @NotEmpty(message = "destination must not be empty")
    private String destination;

    @NotEmpty(message = "departureDate must not be empty")
    private LocalDate departureDate;

    @NotEmpty(message = "arrivalDate must not be empty")
    private LocalDate arrivalDate;

    @NotEmpty(message = "flight must not be empty")
    @ManyToOne
    @JoinColumn(name = "flight_id", nullable = false)
    private Flight flight;

    @NotEmpty(message = "intermediateStops must not be empty")
    @ElementCollection
    @CollectionTable(name = "flight_trip_stops", joinColumns = @JoinColumn(name = "flight_trip_id"))
    private List<IntermediateStop> intermediateStops;


}
