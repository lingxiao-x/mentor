package com.lingxiao.mentor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Mentor 学习驾驶舱 —— 启动入口
 * 缓存由 {@link com.lingxiao.mentor.config.WebConfig} 统一配置并启用。
 */
@SpringBootApplication
public class MentorApplication {

    public static void main(String[] args) {
        SpringApplication.run(MentorApplication.class, args);
    }
}
