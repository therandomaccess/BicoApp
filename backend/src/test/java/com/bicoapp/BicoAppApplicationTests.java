package com.bicoapp;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Context-load testi.
 * Yalnızca DB_URL environment variable set edilmişse çalışır,
 * çünkü full context PostgreSQL bağlantısı gerektirir.
 */
@SpringBootTest
@EnabledIfEnvironmentVariable(named = "DB_URL", matches = ".+")
class BicoAppApplicationTests {

	@Test
	void contextLoads() {
	}

}
