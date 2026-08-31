DROP TABLE IF EXISTS note_tags;
DROP TABLE IF EXISTS error_logs;
DROP TABLE IF EXISTS notes;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    color VARCHAR(20) DEFAULT '#6366f1',
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tags (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    summary VARCHAR(500),
    content CLOB,
    difficulty INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'DRAFT',
    category_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE note_tags (
    note_id BIGINT NOT NULL,
    tag_id BIGINT NOT NULL,
    PRIMARY KEY (note_id, tag_id),
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

CREATE TABLE error_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    error_message CLOB,
    description CLOB,
    solution CLOB,
    severity VARCHAR(20) DEFAULT 'MEDIUM',
    note_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE SET NULL
);

-- 索引：加速常用查询路径
CREATE INDEX idx_notes_category   ON notes(category_id);
CREATE INDEX idx_notes_status     ON notes(status);
CREATE INDEX idx_notes_created    ON notes(created_at DESC);
CREATE INDEX idx_notes_updated    ON notes(updated_at DESC);
CREATE INDEX idx_notes_title      ON notes(title);

CREATE INDEX idx_tags_name        ON tags(name);

CREATE INDEX idx_error_logs_severity ON error_logs(severity);
CREATE INDEX idx_error_logs_note     ON error_logs(note_id);
CREATE INDEX idx_error_logs_created  ON error_logs(created_at DESC);
CREATE INDEX idx_error_logs_title    ON error_logs(title);

CREATE INDEX idx_categories_sort   ON categories(sort_order ASC);
CREATE INDEX idx_note_tags_tag     ON note_tags(tag_id);
