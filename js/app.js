const App = {
    currentPage: 'home',
    selectedCategory: null,
    searchKeyword: '',

    init() {
        this.navigate('home');
        this.setupEventListeners();
    },

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.sidebar')) {
                this.closeSidebar();
            }
        });
    },

    navigate(page, params = {}) {
        this.currentPage = page;
        const titles = {
            home: '仪表盘',
            notes: '笔记管理',
            errors: '踩坑记录',
            categories: '分类管理',
            settings: '数据设置',
            noteDetail: '笔记详情',
            noteForm: '编辑笔记',
            errorForm: '编辑踩坑'
        };
        document.getElementById('navTitle').textContent = titles[page] || 'Mentor';
        this.updateBottomNav();
        this.render(page, params);
        window.scrollTo(0, 0);
    },

    updateBottomNav() {
        document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === this.currentPage);
        });
    },

    render(page, params) {
        const main = document.getElementById('mainContent');
        const renderers = {
            home: () => this.renderHome(),
            notes: () => this.renderNotes(),
            errors: () => this.renderErrors(),
            categories: () => this.renderCategories(),
            settings: () => this.renderSettings(),
            noteDetail: () => this.renderNoteDetail(params.id),
            noteForm: () => this.renderNoteForm(params.id),
            errorForm: () => this.renderErrorForm(params.id)
        };
        main.innerHTML = (renderers[page] || renderers.home)();
        main.classList.remove('fade-in');
        void main.offsetWidth;
        main.classList.add('fade-in');
        this.afterRender(page, params);
    },

    afterRender(page, params) {
        if (page === 'notes' && this.searchKeyword) {
            document.getElementById('searchInput').value = this.searchKeyword;
        }
    },

    renderHome() {
        const stats = Store.getStats();
        const categories = Store.getCategories();
        const recentNotes = Store.getNotes().slice(0, 5);

        return `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📝</div>
                    <div class="stat-value">${stats.totalNotes}</div>
                    <div class="stat-label">总笔记</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">✅</div>
                    <div class="stat-value">${stats.publishedNotes}</div>
                    <div class="stat-label">已发布</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🐛</div>
                    <div class="stat-value">${stats.totalErrors}</div>
                    <div class="stat-label">踩坑记录</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🏷️</div>
                    <div class="stat-value">${stats.totalCategories}</div>
                    <div class="stat-label">分类数</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">📚 分类浏览</div>
                </div>
                <div class="category-list">
                    <div class="category-chip ${this.selectedCategory === null ? 'active' : ''}" 
                         onclick="App.filterByCategory(null)">
                        全部
                    </div>
                    ${categories.map(c => `
                        <div class="category-chip ${this.selectedCategory === c.id ? 'active' : ''}" 
                             onclick="App.filterByCategory(${c.id})">
                            <span class="category-dot" style="background:${c.color}"></span>
                            ${c.name}
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">📝 最近笔记</div>
                    <a href="#" style="color:var(--primary);font-size:14px;text-decoration:none;" onclick="App.navigate('notes');return false;">查看全部 ›</a>
                </div>
                ${recentNotes.length > 0 ? `
                    <div class="note-list">
                        ${recentNotes.map(n => this.renderNoteCard(n)).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <div class="empty-state-icon">📝</div>
                        <div class="empty-state-text">还没有笔记</div>
                        <div class="empty-state-hint">点击下方 + 按钮创建第一个笔记</div>
                    </div>
                `}
            </div>
        `;
    },

    renderNoteCard(note) {
        const category = Store.getCategoryById(note.categoryId);
        const tags = (note.tagIds || []).map(id => Store.getTagById(id)).filter(Boolean);
        const stars = '⭐'.repeat(note.difficulty);

        return `
            <div class="note-card" onclick="App.navigate('noteDetail', {id: ${note.id}})">
                <div class="note-title">${this.escapeHtml(note.title)}</div>
                <div class="note-summary">${this.escapeHtml(note.summary || '')}</div>
                <div class="note-meta">
                    ${category ? `<span style="color:${category.color}">● ${category.name}</span>` : ''}
                    <span class="difficulty">${stars}</span>
                    <span class="status-badge ${note.status === 'PUBLISHED' ? 'status-published' : 'status-draft'}">
                        ${note.status === 'PUBLISHED' ? '已发布' : '草稿'}
                    </span>
                    ${tags.slice(0, 2).map(t => `<span class="tag-chip">${t.name}</span>`).join('')}
                </div>
            </div>
        `;
    },

    renderNotes() {
        const categories = Store.getCategories();
        const notes = this.searchKeyword ? 
            Store.searchNotes(this.searchKeyword) : 
            Store.getNotes(this.selectedCategory);

        return `
            <div class="search-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input type="text" id="searchInput" placeholder="搜索笔记..." 
                       oninput="App.onSearch(this.value)">
            </div>

            <div class="category-list">
                <div class="category-chip ${this.selectedCategory === null ? 'active' : ''}" 
                     onclick="App.filterByCategory(null)">
                    全部
                </div>
                ${categories.map(c => `
                    <div class="category-chip ${this.selectedCategory === c.id ? 'active' : ''}" 
                         onclick="App.filterByCategory(${c.id})">
                        <span class="category-dot" style="background:${c.color}"></span>
                        ${c.name}
                    </div>
                `).join('')}
            </div>

            ${notes.length > 0 ? `
                <div class="note-list">
                    ${notes.map(n => this.renderNoteCard(n)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <div class="empty-state-text">${this.searchKeyword ? '没有找到相关笔记' : '还没有笔记'}</div>
                    <div class="empty-state-hint">点击下方 + 按钮创建第一个笔记</div>
                </div>
            `}
        `;
    },

    renderErrors() {
        const errors = Store.getErrorLogs();

        return `
            ${errors.length > 0 ? `
                <div class="error-list">
                    ${errors.map(e => {
                        const severityColors = { HIGH: 'severity-high', MEDIUM: 'severity-medium', LOW: 'severity-low' };
                        const severityTexts = { HIGH: '严重', MEDIUM: '中等', LOW: '轻微' };
                        return `
                            <div class="error-card">
                                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                    <div class="error-title">${this.escapeHtml(e.title)}</div>
                                    <span class="severity ${severityColors[e.severity] || 'severity-low'}">${severityTexts[e.severity] || e.severity}</span>
                                </div>
                                <div class="error-message">${this.escapeHtml(e.errorMessage)}</div>
                                ${e.solution ? `<div class="error-solution">💡 ${this.escapeHtml(e.solution)}</div>` : ''}
                                <div style="display:flex;gap:8px;margin-top:12px;">
                                    <button class="btn btn-sm btn-secondary" onclick="App.editError(${e.id})">编辑</button>
                                    <button class="btn btn-sm btn-danger" onclick="App.deleteError(${e.id})">删除</button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">🐛</div>
                    <div class="empty-state-text">还没有踩坑记录</div>
                    <div class="empty-state-hint">遇到问题时记录下来，方便以后查阅</div>
                </div>
            `}
        `;
    },

    renderCategories() {
        const categories = Store.getCategories();

        return `
            <div class="card" style="margin-bottom:16px;">
                <button class="btn btn-primary" onclick="App.addCategory()">+ 添加分类</button>
            </div>
            ${categories.length > 0 ? `
                <div class="note-list">
                    ${categories.map(c => {
                        const count = Store.getNotes(c.id).length;
                        return `
                            <div class="note-card">
                                <div style="display:flex;align-items:center;gap:12px;">
                                    <span class="category-dot" style="background:${c.color};width:16px;height:16px;border-radius:50%;flex-shrink:0;"></span>
                                    <div style="flex:1;">
                                        <div style="font-weight:600;">${this.escapeHtml(c.name)}</div>
                                        <div style="font-size:13px;color:var(--text-secondary);">${count} 篇笔记</div>
                                    </div>
                                    <button class="btn btn-sm btn-secondary" onclick="App.editCategory(${c.id})">编辑</button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">🏷️</div>
                    <div class="empty-state-text">还没有分类</div>
                </div>
            `}
        `;
    },

    renderSettings() {
        const stats = Store.getStats();
        const data = Store.load();

        return `
            <div class="settings-section">
                <div class="settings-item" onclick="App.exportData()">
                    <div style="display:flex;align-items:center;">
                        <span class="settings-icon">📤</span>
                        <div>
                            <div class="settings-label">导出数据到文件</div>
                            <div class="settings-desc">备份所有数据为 JSON 文件</div>
                        </div>
                    </div>
                    <span class="settings-arrow">›</span>
                </div>
                <div class="settings-item" onclick="document.getElementById('importFile').click()">
                    <div style="display:flex;align-items:center;">
                        <span class="settings-icon">📥</span>
                        <div>
                            <div class="settings-label">从文件导入数据</div>
                            <div class="settings-desc">从 JSON 文件恢复数据</div>
                        </div>
                    </div>
                    <span class="settings-arrow">›</span>
                </div>
                <input type="file" id="importFile" accept=".json" style="display:none" onchange="App.importData(event)">
            </div>

            <div class="settings-section">
                <div class="settings-item" onclick="App.resetData()">
                    <div style="display:flex;align-items:center;">
                        <span class="settings-icon">🔄</span>
                        <div>
                            <div class="settings-label">重置所有数据</div>
                            <div class="settings-desc">恢复为初始示例数据</div>
                        </div>
                    </div>
                    <span class="settings-arrow">›</span>
                </div>
            </div>

            <div class="card" style="text-align:center;">
                <h3 style="font-size:16px;margin-bottom:12px;">📊 数据统计</h3>
                <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">
                    <div>
                        <div style="font-size:24px;font-weight:700;color:var(--primary);">${stats.totalNotes}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">笔记</div>
                    </div>
                    <div>
                        <div style="font-size:24px;font-weight:700;color:var(--primary);">${stats.totalErrors}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">踩坑</div>
                    </div>
                    <div>
                        <div style="font-size:24px;font-weight:700;color:var(--primary);">${stats.totalCategories}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">分类</div>
                    </div>
                    <div>
                        <div style="font-size:24px;font-weight:700;color:var(--primary);">${data.tags.length}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">标签</div>
                    </div>
                </div>
                <div style="margin-top:16px;font-size:12px;color:var(--text-secondary);">
                    最后更新: ${new Date(data.meta.updatedAt).toLocaleString('zh-CN')}
                </div>
            </div>

            <div class="card" style="text-align:center;">
                <p style="color:var(--text-secondary);font-size:13px;line-height:1.6;">
                    Mentor · 学习驾驶舱<br>
                    记录即成长，代码即笔记<br>
                    v${Store.VERSION}
                </p>
                <a href="https://github.com/lingxiao-x/mentor" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:6px 14px;border-radius:16px;background:rgba(79,70,229,0.1);color:var(--primary);text-decoration:none;font-size:12px;font-weight:500;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.61-4.04-1.61-.54-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    访问 GitHub 项目
                </a>
            </div>
        `;
    },

    renderNoteDetail(id) {
        const note = Store.getNoteById(id);
        if (!note) {
            return '<div class="empty-state"><div class="empty-state-icon">😢</div><div class="empty-state-text">笔记不存在</div></div>';
        }

        const category = Store.getCategoryById(note.categoryId);
        const tags = (note.tagIds || []).map(id => Store.getTagById(id)).filter(Boolean);
        const stars = '⭐'.repeat(note.difficulty);

        return `
            <div class="detail-header">
                <button class="btn-back" onclick="history.back()">‹ 返回</button>
            </div>

            <div class="detail-title">${this.escapeHtml(note.title)}</div>
            
            <div class="detail-meta">
                ${category ? `<span style="color:${category.color}">● ${category.name}</span>` : ''}
                <span class="difficulty">${stars}</span>
                <span class="status-badge ${note.status === 'PUBLISHED' ? 'status-published' : 'status-draft'}">
                    ${note.status === 'PUBLISHED' ? '已发布' : '草稿'}
                </span>
            </div>

            ${tags.length > 0 ? `
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;">
                    ${tags.map(t => `<span class="tag-chip">${t.name}</span>`).join('')}
                </div>
            ` : ''}

            <div class="detail-content">
                ${this.renderMarkdown(note.content)}
            </div>

            <div style="display:flex;gap:12px;margin-top:16px;">
                <button class="btn btn-secondary" onclick="App.navigate('noteForm', {id: ${note.id}})">编辑</button>
                <button class="btn btn-danger" onclick="App.deleteNote(${note.id})">删除</button>
            </div>
        `;
    },

    renderNoteForm(id) {
        const note = id ? Store.getNoteById(id) : {
            title: '', summary: '', content: '',
            difficulty: 1, status: 'DRAFT', categoryId: null, tagIds: []
        };
        const categories = Store.getCategories();
        const tags = Store.getTags();

        return `
            <div class="detail-header">
                <button class="btn-back" onclick="history.back()">‹ 返回</button>
            </div>

            <div class="form-group">
                <label class="form-label">标题 *</label>
                <input type="text" class="form-input" id="noteTitle" value="${this.escapeHtml(note.title)}" placeholder="笔记标题">
            </div>

            <div class="form-group">
                <label class="form-label">摘要</label>
                <input type="text" class="form-input" id="noteSummary" value="${this.escapeHtml(note.summary || '')}" placeholder="简短描述">
            </div>

            <div class="form-group">
                <label class="form-label">内容 (支持 Markdown)</label>
                <textarea class="form-textarea" id="noteContent" placeholder="# 标题&#10;&#10;内容...">${this.escapeHtml(note.content || '')}</textarea>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">分类</label>
                    <select class="form-select" id="noteCategory">
                        <option value="">选择分类</option>
                        ${categories.map(c => `
                            <option value="${c.id}" ${note.categoryId === c.id ? 'selected' : ''}>${c.name}</option>
                        `).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">难度</label>
                    <select class="form-select" id="noteDifficulty">
                        <option value="1" ${note.difficulty === 1 ? 'selected' : ''}>⭐ 入门</option>
                        <option value="2" ${note.difficulty === 2 ? 'selected' : ''}>⭐⭐ 进阶</option>
                        <option value="3" ${note.difficulty === 3 ? 'selected' : ''}>⭐⭐⭐ 高级</option>
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">状态</label>
                <select class="form-select" id="noteStatus">
                    <option value="DRAFT" ${note.status === 'DRAFT' ? 'selected' : ''}>草稿</option>
                    <option value="PUBLISHED" ${note.status === 'PUBLISHED' ? 'selected' : ''}>已发布</option>
                </select>
            </div>

            <div class="form-group">
                <label class="form-label">标签</label>
                <div class="tag-selector" id="tagSelector">
                    ${tags.map(t => {
                        const selected = (note.tagIds || []).includes(t.id);
                        return `<div class="tag-option ${selected ? 'selected' : ''}" data-tag-id="${t.id}" onclick="App.toggleTag(${t.id}, this)">${t.name}</div>`;
                    }).join('')}
                </div>
            </div>

            <button class="btn btn-primary" onclick="App.saveNote(${id || 'null'})">保存笔记</button>
        `;
    },

    renderErrorForm(id) {
        const error = id ? Store.getErrorById(id) : {
            title: '', errorMessage: '', solution: '', severity: 'MEDIUM', noteId: null
        };
        const notes = Store.getNotes();

        return `
            <div class="detail-header">
                <button class="btn-back" onclick="history.back()">‹ 返回</button>
            </div>

            <div class="form-group">
                <label class="form-label">标题 *</label>
                <input type="text" class="form-input" id="errorTitle" value="${this.escapeHtml(error.title)}" placeholder="问题标题">
            </div>

            <div class="form-group">
                <label class="form-label">错误信息 *</label>
                <textarea class="form-textarea" id="errorMessage" placeholder="完整的错误信息">${this.escapeHtml(error.errorMessage)}</textarea>
            </div>

            <div class="form-group">
                <label class="form-label">解决方案</label>
                <textarea class="form-textarea" id="errorSolution" placeholder="解决问题的方法">${this.escapeHtml(error.solution || '')}</textarea>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">严重级别</label>
                    <select class="form-select" id="errorSeverity">
                        <option value="LOW" ${error.severity === 'LOW' ? 'selected' : ''}>轻微</option>
                        <option value="MEDIUM" ${error.severity === 'MEDIUM' ? 'selected' : ''}>中等</option>
                        <option value="HIGH" ${error.severity === 'HIGH' ? 'selected' : ''}>严重</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">关联笔记</label>
                    <select class="form-select" id="errorNoteId">
                        <option value="">选择笔记</option>
                        ${notes.map(n => `
                            <option value="${n.id}" ${error.noteId === n.id ? 'selected' : ''}>${n.title}</option>
                        `).join('')}
                    </select>
                </div>
            </div>

            <button class="btn btn-primary" onclick="App.saveError(${id || 'null'})">保存记录</button>
        `;
    },

    // ========== 操作方法 ==========

    filterByCategory(categoryId) {
        this.selectedCategory = categoryId;
        this.navigate(this.currentPage === 'home' ? 'home' : 'notes');
    },

    onSearch(keyword) {
        this.searchKeyword = keyword;
        this.renderNotes();
    },

    toggleTag(tagId, element) {
        element.classList.toggle('selected');
    },

    saveNote(id) {
        const getVal = (id) => document.getElementById(id)?.value || '';
        const getTags = () => {
            const selected = document.querySelectorAll('#tagSelector .tag-option.selected');
            return Array.from(selected).map(el => parseInt(el.dataset.tagId));
        };

        const note = {
            title: getVal('noteTitle'),
            summary: getVal('noteSummary'),
            content: getVal('noteContent'),
            categoryId: parseInt(getVal('noteCategory')) || null,
            difficulty: parseInt(getVal('noteDifficulty')),
            status: getVal('noteStatus'),
            tagIds: getTags()
        };

        if (!note.title.trim()) {
            this.showToast('请输入标题');
            return;
        }

        if (id) {
            Store.saveNote({ ...note, id });
            this.showToast('笔记已更新');
            this.navigate('noteDetail', { id });
        } else {
            const saved = Store.saveNote(note);
            this.showToast('笔记已保存');
            this.navigate('noteDetail', { id: saved.id });
        }
    },

    deleteNote(id) {
        if (confirm('确定删除这个笔记吗？关联的踩坑记录也会被删除。')) {
            Store.deleteNote(id);
            this.showToast('已删除');
            this.navigate('home');
        }
    },

    saveError(id) {
        const getVal = (id) => document.getElementById(id)?.value || '';
        const noteId = getVal('errorNoteId');

        const error = {
            title: getVal('errorTitle'),
            errorMessage: getVal('errorMessage'),
            solution: getVal('errorSolution'),
            severity: getVal('errorSeverity'),
            noteId: noteId ? parseInt(noteId) : null
        };

        if (!error.title.trim()) {
            this.showToast('请输入标题');
            return;
        }

        if (!error.errorMessage.trim()) {
            this.showToast('请输入错误信息');
            return;
        }

        if (id) {
            Store.saveError({ ...error, id });
            this.showToast('记录已更新');
        } else {
            Store.saveError(error);
            this.showToast('记录已保存');
        }
        this.navigate('errors');
    },

    editError(id) {
        this.navigate('errorForm', { id });
    },

    deleteError(id) {
        if (confirm('确定删除这个踩坑记录吗？')) {
            Store.deleteError(id);
            this.showToast('已删除');
            this.navigate('errors');
        }
    },

    addCategory() {
        const name = prompt('分类名称:');
        if (!name) return;
        const colors = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'];
        const color = prompt('颜色值 (如 #ef4444):', colors[Math.floor(Math.random() * colors.length)]) || '#6b7280';
        Store.saveCategory({ name, color });
        this.showToast('分类已添加');
        this.navigate('categories');
    },

    editCategory(id) {
        const category = Store.getCategoryById(id);
        const name = prompt('分类名称:', category.name);
        if (!name) return;
        const color = prompt('颜色值:', category.color);
        if (!color) return;
        Store.saveCategory({ ...category, name, color });
        this.showToast('分类已更新');
        this.navigate('categories');
    },

    showQuickAdd() {
        const overlay = document.getElementById('modalOverlay');
        const content = document.getElementById('modalContent');
        content.innerHTML = `
            <div class="modal-handle"></div>
            <div class="modal-title">快速添加</div>
            <div class="quick-actions">
                <button class="quick-action" onclick="App.closeModal();App.navigate('noteForm')">
                    <span class="quick-action-icon">📝</span>
                    <span class="quick-action-label">新建笔记</span>
                </button>
                <button class="quick-action" onclick="App.closeModal();App.navigate('errorForm')">
                    <span class="quick-action-icon">🐛</span>
                    <span class="quick-action-label">记录踩坑</span>
                </button>
                <button class="quick-action" onclick="App.closeModal();App.addCategory()">
                    <span class="quick-action-icon">🏷️</span>
                    <span class="quick-action-label">添加分类</span>
                </button>
                <button class="quick-action" onclick="App.closeModal();App.navigate('categories')">
                    <span class="quick-action-icon">📋</span>
                    <span class="quick-action-label">管理分类</span>
                </button>
            </div>
        `;
        overlay.classList.add('active');
    },

    closeModal(e) {
        if (e && e.target.id !== 'modalOverlay' && e.type === 'click') {
            // Only close if clicking on overlay, not content
            if (e.target.closest('.modal-content')) return;
        }
        document.getElementById('modalOverlay').classList.remove('active');
    },

    toggleMenu() {
        document.getElementById('sidebar').classList.toggle('active');
        document.getElementById('sidebarOverlay').classList.toggle('active');
    },

    closeSidebar() {
        document.getElementById('sidebar').classList.remove('active');
        document.getElementById('sidebarOverlay').classList.remove('active');
    },

    exportData() {
        if (confirm('确定导出数据吗？将下载一个 JSON 文件。')) {
            Store.export();
            this.showToast('数据已导出');
        }
    },

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        if (confirm('导入数据会覆盖当前所有数据，确定继续吗？')) {
            Store.import(file).then(() => {
                this.showToast('数据已导入');
                this.navigate('home');
            }).catch(err => {
                alert('导入失败：' + err.message);
            });
        }
        event.target.value = '';
    },

    resetData() {
        if (confirm('确定重置所有数据吗？将恢复为初始示例数据，当前数据会丢失！')) {
            Store.reset();
            this.showToast('数据已重置');
            this.navigate('home');
        }
    },

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    },

    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str || '';
        return div.innerHTML;
    },

    renderMarkdown(md) {
        let html = md;
        html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
        html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
        html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/^\* (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        html = html.replace(/\n\n/g, '</p><p>');
        html = html.replace(/\n/g, '<br>');
        html = '<p>' + html + '</p>';
        html = html.replace(/<p><\/p>/g, '');
        return html;
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
