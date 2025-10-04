package com.amp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@EntityScan("com.amp.entity")
@EnableJpaRepositories("com.amp.repository")
@SpringBootApplication
@EnableFeignClients(basePackages = "com.amp.client")
public class HotelMgmtSytmApplication {
	public static void main(String[] args) {
		SpringApplication.run(HotelMgmtSytmApplication.class, args);
	}

}
