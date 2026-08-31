package com.lingxiao.mentor.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.concurrent.TimeUnit;

/**
 * Web 层通用配置：
 * 1. CORS 跨域：允许 GitHub Pages / 本地静态站 调用 /api
 * 2. Caffeine 本地缓存：为仪表盘、最近列表提供容量+过期策略
 */
@Configuration
@EnableCaching
public class WebConfig implements WebMvcConfigurer {

    /**
     * 放开 /api/** 的跨域访问（开发模式、GitHub Pages SPA、手机端都需要）
     * 生产环境可把 allowedOrigins 替换为具体域名白名单
     */
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }

    /**
     * 统一的 Caffeine 缓存管理器：
     * - 初始容量 128
     * - 最大容量 1024（避免 OOM）
     * - 写入后 10 分钟过期（保证数据新鲜度 + 避免脏读）
     * 各缓存空间共享此策略，有特殊需求可单独建 Cache Bean
     */
    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager manager = new CaffeineCacheManager(
                "noteRecent",
                "errorRecent",
                "dashboardStats",
                "categories",
                "tags"
        );
        manager.setCaffeine(Caffeine.newBuilder()
                .initialCapacity(128)
                .maximumSize(1024)
                .expireAfterWrite(10, TimeUnit.MINUTES)
                .expireAfterAccess(5, TimeUnit.MINUTES)
                .recordStats());
        return manager;
    }
}
