package com.ecommerce.store.controllers;

import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    private final MeterRegistry meterRegistry;

    public AnalyticsController(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
    }

    @PostMapping("/checkout-initiated")
    public ResponseEntity<Void> trackCheckoutInitiated() {
        meterRegistry.counter("checkout_initiated_total").increment();
        return ResponseEntity.ok().build();
    }

    @PostMapping("/checkout-abandoned")
    public ResponseEntity<Void> trackCheckoutAbandoned() {
        meterRegistry.counter("checkout_abandoned_total").increment();
        return ResponseEntity.ok().build();
    }
}
