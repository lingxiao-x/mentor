package com.lingxiao.mentor.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * REST API 统一响应体包装类
 *
 * @param <T> 响应数据类型
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {

    /** 业务状态码：0 表示成功，非 0 表示失败 */
    private int code;

    /** 简短提示信息 */
    private String message;

    /** 业务数据 */
    private T data;

    /** 响应时间戳 */
    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();

    /** 追踪 ID（后续可对接链路追踪） */
    private String traceId;

    /* ---------- 静态工厂方法 ---------- */

    public static <T> ApiResponse<T> ok() {
        return ApiResponse.<T>builder().code(0).message("success").build();
    }

    public static <T> ApiResponse<T> ok(T data) {
        return ApiResponse.<T>builder().code(0).message("success").data(data).build();
    }

    public static <T> ApiResponse<T> ok(String message, T data) {
        return ApiResponse.<T>builder().code(0).message(message).data(data).build();
    }

    public static <T> ApiResponse<T> fail(int code, String message) {
        return ApiResponse.<T>builder().code(code).message(message).build();
    }

    public static <T> ApiResponse<T> fail(String message) {
        return fail(400, message);
    }

    public static <T> ApiResponse<T> notFound(String message) {
        return fail(404, message);
    }

    public static <T> ApiResponse<T> error(String message) {
        return fail(500, message);
    }
}
