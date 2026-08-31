const App = {
    currentPage: 'home',
    selectedCategory: null,
    selectedParent: null,
    searchKeyword: '',
    /** 搜索防抖定时器（避免每次键盘输入都触发全量过滤+重渲） */
    _searchDebounce: null,
    /** 搜索防抖等待毫秒数 */
    SEARCH_DEBOUNCE_MS: 200,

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
            home: '首页',
            tutorials: '学习教程',
            personal: '我的笔记',
            errors: '踩坑记录',
            categories: '分类浏览',
            settings: '数据设置',
            noteDetail: '笔记详情',
            noteForm: '编辑教程',
            personalNoteForm: '新建笔记',
            errorForm: '编辑踩坑'
        };
        document.getElementById('navTitle').textContent = titles[page] || 'Mentor';
        this.updateBottomNav();
        this.render(page, params);
        window.scrollTo(0, 0);
    },

    updateBottomNav() {
        document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
            const page = item.dataset.page;
            if (page) {
                item.classList.toggle('active', item.dataset.page === this.currentPage);
            }
        });
    },

    render(page, params) {
        const main = document.getElementById('mainContent');
        const renderers = {
            home: () => this.renderHome(),
            tutorials: () => this.renderTutorials(),
            personal: () => this.renderPersonal(),
            errors: () => this.renderErrors(),
            categories: () => this.renderCategories(),
            settings: () => this.renderSettings(),
            noteDetail: () => this.renderNoteDetail(params.id),
            noteForm: () => this.renderNoteForm(params.id),
            personalNoteForm: () => this.renderPersonalNoteForm(params.id),
            errorForm: () => this.renderErrorForm(params.id)
        };
        main.innerHTML = (renderers[page] || renderers.home)();
        main.classList.remove('fade-in');
        void main.offsetWidth;
        main.classList.add('fade-in');
        this.afterRender(page, params);
    },

    afterRender(page, params) {
        if ((page === 'tutorials' || page === 'personal') && this.searchKeyword) {
            const el = document.getElementById('searchInput');
            if (el) el.value = this.searchKeyword;
        }
    },

    renderHome() {
        const stats = Store.getStats();
        const parentCats = Store.getParentCategories();
        const recentNotes = Store.getTutorialNotes().slice(0, 3);
        const personalCount = Store.getPersonalNotes().length;

        let tutorialsHtml = '';
        parentCats.forEach(pc => {
            const subCats = Store.getSubCategories(pc.id);
            const subNotes = Store.getNotes().filter(n => subCats.some(sc => sc.id === n.categoryId) && (n.type || 'tutorial') === 'tutorial');
            tutorialsHtml += `
                <div class="parent-category-card" onclick="App.filterByParent(${pc.id})">
                    <div class="parent-cat-header">
                        <span class="parent-cat-icon">${pc.icon}</span>
                        <div class="parent-cat-info">
                            <div class="parent-cat-name">${this.escapeHtml(pc.name)}</div>
                            <div class="parent-cat-count">${subNotes.length} 篇教程 · ${subCats.length} 个子分类</div>
                        </div>
                    </div>
                    <div class="parent-cat-children">
                        ${subCats.slice(0, 4).map(sc => `<span class="sub-cat-tag" style="background:${sc.color}">${this.escapeHtml(sc.name)}</span>`).join('')}
                    </div>
                </div>
            `;
        });

        return `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📚</div>
                    <div class="stat-value">${stats.totalNotes}</div>
                    <div class="stat-label">学习教程</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📝</div>
                    <div class="stat-value">${personalCount}</div>
                    <div class="stat-label">我的笔记</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🐛</div>
                    <div class="stat-value">${stats.totalErrors}</div>
                    <div class="stat-label">踩坑记录</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🏷️</div>
                    <div class="stat-value">${Store.getCategories().length}</div>
                    <div class="stat-label">子分类</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">📚 三大分类</div>
                    <span style="font-size:12px;color:var(--text-secondary);">点击进入查看</span>
                </div>
                <div class="parent-category-grid">
                    ${tutorialsHtml}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-title">📝 推荐教程</div>
                    <a href="#" style="color:var(--primary);font-size:14px;text-decoration:none;" onclick="App.navigate('tutorials');return false;">查看全部 ›</a>
                </div>
                ${recentNotes.length > 0 ? `
                    <div class="note-list">
                        ${recentNotes.map(n => this.renderNoteCard(n)).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <div class="empty-state-icon">📚</div>
                        <div class="empty-state-text">暂无教程</div>
                    </div>
                `}
            </div>
        `;
    },

    renderNoteCard(note) {
        const category = Store.getCategoryById(note.categoryId);
        const tags = (note.tagIds || []).map(id => Store.getTagById(id)).filter(Boolean);
        const stars = note.difficulty ? '⭐'.repeat(note.difficulty) : '';
        const type = note.type || 'tutorial';

        return `
            <div class="note-card" onclick="App.navigate('noteDetail', {id: ${note.id}})">
                <div class="note-title">
                    ${type === 'personal' ? '<span style="color:#f59e0b;font-size:12px;margin-right:6px;">📝 个人</span>' : ''}
                    ${this.escapeHtml(note.title)}
                </div>
                <div class="note-summary">${this.escapeHtml(note.summary || '')}</div>
                <div class="note-meta">
                    ${category ? `<span style="color:${category.color}">● ${category.name}</span>` : ''}
                    ${stars ? `<span class="difficulty">${stars}</span>` : ''}
                    ${note.status ? `<span class="status-badge ${note.status === 'PUBLISHED' ? 'status-published' : 'status-draft'}">
                        ${note.status === 'PUBLISHED' ? '已发布' : '草稿'}
                    </span>` : ''}
                    ${tags.slice(0, 2).map(t => `<span class="tag-chip">${t.name}</span>`).join('')}
                </div>
            </div>
        `;
    },

    renderTutorials() {
        const parentCats = Store.getParentCategories();
        const categories = this.selectedParent 
            ? Store.getSubCategories(this.selectedParent) 
            : Store.getCategories();

        let notes;
        if (this.searchKeyword) {
            notes = Store.searchNotes(this.searchKeyword).filter(n => (n.type || 'tutorial') === 'tutorial');
        } else if (this.selectedParent && !this.selectedCategory) {
            const subCatIds = Store.getSubCategories(this.selectedParent).map(c => c.id);
            notes = Store.getNotes(null, 'tutorial').filter(n => subCatIds.includes(n.categoryId));
        } else {
            notes = Store.getNotes(this.selectedCategory, 'tutorial');
        }

        return `
            <div class="search-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input type="text" id="searchInput" placeholder="搜索教程..." 
                       oninput="App.onSearch(this.value)">
            </div>

            <div class="parent-filter-bar">
                <div class="category-chip ${this.selectedParent === null ? 'active' : ''}" 
                     onclick="App.filterByParent(null)">
                    全部教程
                </div>
                ${parentCats.map(pc => `
                    <div class="category-chip ${this.selectedParent === pc.id ? 'active' : ''}" 
                         onclick="App.filterByParent(${pc.id})">
                        <span>${pc.icon}</span> ${pc.name}
                    </div>
                `).join('')}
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
                    <div class="empty-state-icon">📚</div>
                    <div class="empty-state-text">${this.searchKeyword ? '没有找到相关教程' : '还没有教程'}</div>
                </div>
            `}
        `;
    },

    renderPersonal() {
        const notes = this.searchKeyword ? 
            Store.searchNotes(this.searchKeyword).filter(n => (n.type || 'tutorial') === 'personal') : 
            Store.getPersonalNotes();

        return `
            <div class="search-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input type="text" id="searchInput" placeholder="搜索笔记..." 
                       oninput="App.onSearch(this.value)">
            </div>

            <div class="toolbar" style="justify-content:flex-end;">
                <button class="btn-primary" onclick="App.navigate('personalNoteForm')">
                    + 新建笔记
                </button>
            </div>

            ${notes.length > 0 ? `
                <div class="note-list">
                    ${notes.map(n => this.renderNoteCard(n)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <div class="empty-state-text">还没有个人笔记</div>
                    <div class="empty-state-hint">点击中间 + 按钮快速记录</div>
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
                            <div class="error-card ${severityColors[e.severity] || ''}">
                                <div class="error-header">
                                    <span class="severity-badge">${severityTexts[e.severity] || '未知'}</span>
                                    <span class="error-date">${new Date(e.createdAt).toLocaleDateString('zh-CN')}</span>
                                </div>
                                <div class="error-title">${this.escapeHtml(e.title)}</div>
                                <div class="error-content">
                                    <div class="error-block">
                                        <div class="error-label">错误信息</div>
                                        <div class="error-text">${this.escapeHtml(e.errorMessage)}</div>
                                    </div>
                                    <div class="error-block">
                                        <div class="error-label">解决方案</div>
                                        <div class="error-text">${this.escapeHtml(e.solution)}</div>
                                    </div>
                                </div>
                                <div class="error-actions">
                                    <a href="#" onclick="App.editError(${e.id});return false;" class="btn-secondary">编辑</a>
                                    <a href="#" onclick="App.deleteError(${e.id});return false;" class="btn-danger-text">删除</a>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">🐛</div>
                    <div class="empty-state-text">还没有踩坑记录</div>
                </div>
            `}
            <div class="fab-spacer"></div>
            <button class="fab" onclick="App.navigate('errorForm')">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
            </button>
        `;
    },

    renderCategories() {
        const parentCats = Store.getParentCategories();
        const categories = Store.getCategories();

        return `
            ${parentCats.map(pc => {
                const subCats = categories.filter(c => c.parentId === pc.id);
                const subCount = subCats.length;
                return `
                    <div class="card" style="margin-bottom:16px;">
                        <div class="card-header">
                            <div class="card-title">${pc.icon} ${this.escapeHtml(pc.name)}</div>
                            <span style="font-size:12px;color:var(--text-secondary);">${subCount} 个子分类</span>
                        </div>
                        <div style="padding:8px 16px 16px;">
                            <div class="category-list">
                                ${subCats.map(c => {
                                    const count = Store.getNotes(c.id).length;
                                    return `
                                        <div class="category-chip ${this.selectedCategory === c.id ? 'active' : ''}" 
                                             style="cursor:pointer;"
                                             onclick="App.navigate('tutorials');App.filterByCategory(${c.id})">
                                            <span class="category-dot" style="background:${c.color}"></span>
                                            ${c.name} <span style="font-size:11px;opacity:.7;">(${count})</span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    },

    renderSettings() {
        const data = Store.load();
        const categoryCount = data.categories.length;
        const noteCount = data.notes.length;
        const errorCount = data.errorLogs.length;

        return `
            <div class="card">
                <div class="card-header">
                    <div class="card-title">📦 数据管理</div>
                </div>
                <div class="data-info">
                    <div class="data-item">
                        <div class="data-label">笔记总数</div>
                        <div class="data-value">${noteCount}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">分类数</div>
                        <div class="data-value">${categoryCount}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">踩坑记录</div>
                        <div class="data-value">${errorCount}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">数据版本</div>
                        <div class="data-value">${data.version || '1.0'}</div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn-primary" onclick="App.exportData()">
                        📤 导出数据
                    </button>
                    <button class="btn-secondary" onclick="document.getElementById('importFile').click()">
                        📥 导入数据
                    </button>
                    <button class="btn-danger" onclick="App.resetData()">
                        🔄 重置数据
                    </button>
                </div>
                <input type="file" id="importFile" accept=".json" style="display:none" onchange="App.importData(event)">
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-title">ℹ️ 关于 Mentor</div>
                </div>
                <div style="padding:16px;color:var(--text-secondary);font-size:14px;line-height:1.6;">
                    <p><strong style="color:var(--text-primary);">Mentor</strong> - 个人技术学习记录系统</p>
                    <p>所有数据存储在浏览器本地，清除浏览器数据会导致记录丢失，请定期导出备份。</p>
                </div>
            </div>
        `;
    },

    renderNoteDetail(id) {
        const note = Store.getNoteById(id);
        if (!note) return '<div class="empty-state"><div class="empty-state-text">笔记不存在</div></div>';

        const category = Store.getCategoryById(note.categoryId);
        const tags = (note.tagIds || []).map(tagId => Store.getTagById(tagId)).filter(Boolean);
        const errors = Store.getErrorsByNoteId(id);
        const type = note.type || 'tutorial';
        const isPersonal = type === 'personal';
        const editPage = isPersonal ? 'personalNoteForm' : 'noteForm';

        return `
            <div class="note-detail">
                <div class="detail-header">
                    <div style="display:flex;align-items:center;gap:8px;">
                        ${type === 'personal' ? '<span style="color:#f59e0b;">📝 个人笔记</span>' : ''}
                        ${category ? `<span style="color:${category.color};">● ${category.name}</span>` : ''}
                    </div>
                    <div class="detail-status">
                        ${note.status ? `<span class="status-badge ${note.status === 'PUBLISHED' ? 'status-published' : 'status-draft'}">${note.status === 'PUBLISHED' ? '已发布' : '草稿'}</span>` : ''}
                        <a href="#" onclick="App.navigate('${editPage}', {id: ${id}});return false;" class="btn-secondary">编辑</a>
                        <a href="#" onclick="App.deleteNote(${id});return false;" class="btn-danger-text">删除</a>
                    </div>
                </div>
                <h1 class="detail-title">${this.escapeHtml(note.title)}</h1>
                ${note.difficulty ? `<div class="detail-difficulty">难度: ${'⭐'.repeat(note.difficulty)}</div>` : ''}
                ${tags.length > 0 ? `
                    <div class="detail-tags">
                        ${tags.map(t => `<span class="tag-chip">${t.name}</span>`).join('')}
                    </div>
                ` : ''}
                <div class="detail-content">
                    ${this.renderMarkdown(note.content || '')}
                </div>
                ${errors.length > 0 ? `
                    <div class="detail-errors">
                        <div class="detail-errors-title">🐛 关联踩坑</div>
                        ${errors.map(err => `
                            <div class="detail-error-item">
                                <div class="error-title">${this.escapeHtml(err.title)}</div>
                                <div class="error-solution">💡 ${this.escapeHtml(err.solution)}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                <div class="detail-meta">
                    创建于 ${new Date(note.createdAt).toLocaleString('zh-CN')}
                    ${note.updatedAt !== note.createdAt ? ` · 更新于 ${new Date(note.updatedAt).toLocaleString('zh-CN')}` : ''}
                </div>
            </div>
        `;
    },

    renderNoteForm(id) {
        const note = id ? Store.getNoteById(id) : {
            title: '', summary: '', content: '', categoryId: null,
            difficulty: 1, status: 'DRAFT', tagIds: []
        };
        const categories = Store.getCategories();
        const tags = Store.getTags();

        return `
            <div class="form-container">
                <div class="form-group">
                    <label>标题 *</label>
                    <input type="text" id="noteTitle" value="${this.escapeHtml(note.title)}" placeholder="笔记标题">
                </div>
                <div class="form-group">
                    <label>摘要</label>
                    <textarea id="noteSummary" rows="2" placeholder="简短描述">${this.escapeHtml(note.summary || '')}</textarea>
                </div>
                <div class="form-group">
                    <label>分类</label>
                    <select id="noteCategory">
                        <option value="">-- 选择分类 --</option>
                        ${categories.map(c => `
                            <option value="${c.id}" ${note.categoryId === c.id ? 'selected' : ''}>${c.name}</option>
                        `).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>难度</label>
                    <select id="noteDifficulty">
                        <option value="1" ${note.difficulty === 1 ? 'selected' : ''}>⭐ 入门</option>
                        <option value="2" ${note.difficulty === 2 ? 'selected' : ''}>⭐⭐ 基础</option>
                        <option value="3" ${note.difficulty === 3 ? 'selected' : ''}>⭐⭐⭐ 进阶</option>
                        <option value="4" ${note.difficulty === 4 ? 'selected' : ''}>⭐⭐⭐⭐ 高级</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>状态</label>
                    <select id="noteStatus">
                        <option value="DRAFT" ${note.status === 'DRAFT' ? 'selected' : ''}>草稿</option>
                        <option value="PUBLISHED" ${note.status === 'PUBLISHED' ? 'selected' : ''}>已发布</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>标签</label>
                    <div id="tagSelector" class="tag-selector">
                        ${tags.map(t => `
                            <div class="tag-option ${(note.tagIds || []).includes(t.id) ? 'selected' : ''}" 
                                 data-tag-id="${t.id}" onclick="App.toggleTag(${t.id}, this)">
                                ${t.name}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="form-group">
                    <label>正文 (支持 Markdown)</label>
                    <textarea id="noteContent" rows="12" placeholder="使用 Markdown 格式编写教学内容...">${this.escapeHtml(note.content || '')}</textarea>
                </div>
                <div class="form-actions">
                    <button class="btn-primary" onclick="App.saveNote(${id ? id : 'null'})">保存</button>
                    <button class="btn-secondary" onclick="App.navigate('${id ? 'noteDetail' : 'tutorials'}', {${id ? 'id: ' + id : ''}})">取消</button>
                </div>
            </div>
        `;
    },

    renderPersonalNoteForm(id) {
        const note = id ? Store.getNoteById(id) : {
            title: '', summary: '', content: '', categoryId: null,
            tagIds: []
        };

        return `
            <div class="form-container">
                <div class="form-group">
                    <label>标题 *</label>
                    <input type="text" id="noteTitle" value="${this.escapeHtml(note.title)}" placeholder="笔记标题">
                </div>
                <div class="form-group">
                    <label>正文 *</label>
                    <textarea id="noteContent" rows="14" placeholder="记录你的想法、知识点、灵感...">${this.escapeHtml(note.content || '')}</textarea>
                </div>
                <div class="form-actions">
                    <button class="btn-primary" onclick="App.savePersonalNote(${id ? id : 'null'})">保存笔记</button>
                    <button class="btn-secondary" onclick="App.navigate('personal')">取消</button>
                </div>
            </div>
        `;
    },

    renderErrorForm(id) {
        const error = id ? Store.getErrorById(id) : {
            title: '', errorMessage: '', solution: '', severity: 'MEDIUM', noteId: null
        };
        const notes = Store.getNotes();

        return `
            <div class="form-container">
                <div class="form-group">
                    <label>标题 *</label>
                    <input type="text" id="errorTitle" value="${this.escapeHtml(error.title)}" placeholder="问题标题">
                </div>
                <div class="form-group">
                    <label>严重程度</label>
                    <select id="errorSeverity">
                        <option value="LOW" ${error.severity === 'LOW' ? 'selected' : ''}>轻度</option>
                        <option value="MEDIUM" ${error.severity === 'MEDIUM' ? 'selected' : ''}>中度</option>
                        <option value="HIGH" ${error.severity === 'HIGH' ? 'selected' : ''}>重度</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>错误信息 *</label>
                    <textarea id="errorMessage" rows="4" placeholder="完整的错误信息">${this.escapeHtml(error.errorMessage)}</textarea>
                </div>
                <div class="form-group">
                    <label>解决方案 *</label>
                    <textarea id="errorSolution" rows="6" placeholder="你是如何解决这个问题的">${this.escapeHtml(error.solution)}</textarea>
                </div>
                <div class="form-group">
                    <label>关联笔记（可选）</label>
                    <select id="errorNoteId">
                        <option value="">-- 无关联 --</option>
                        ${notes.map(n => `
                            <option value="${n.id}" ${error.noteId === n.id ? 'selected' : ''}>${n.title}</option>
                        `).join('')}
                    </select>
                </div>
                <div class="form-actions">
                    <button class="btn-primary" onclick="App.saveError(${id ? id : 'null'})">保存</button>
                    <button class="btn-secondary" onclick="App.navigate('errors')">取消</button>
                </div>
            </div>
        `;
    },

    filterByParent(parentId) {
        this.selectedParent = parentId;
        this.selectedCategory = null;
        this.navigate('tutorials');
    },

    filterByCategory(categoryId) {
        this.selectedCategory = categoryId;
        if (this.currentPage === 'home') {
            this.navigate('tutorials');
        } else {
            this.render(this.currentPage);
        }
    },

    onSearch(val) {
        if (this._searchDebounce) {
            clearTimeout(this._searchDebounce);
        }
        this._searchDebounce = setTimeout(() => {
            this.searchKeyword = val;
            this.render(this.currentPage);
            this._searchDebounce = null;
        }, this.SEARCH_DEBOUNCE_MS);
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
            tagIds: getTags(),
            type: 'tutorial'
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

    savePersonalNote(id) {
        const getVal = (id) => document.getElementById(id)?.value || '';

        const note = {
            title: getVal('noteTitle'),
            content: getVal('noteContent'),
            type: 'personal'
        };

        if (!note.title.trim()) {
            this.showToast('请输入标题');
            return;
        }
        if (!note.content.trim()) {
            this.showToast('请输入内容');
            return;
        }

        if (id) {
            Store.saveNote({ ...note, id });
            this.showToast('笔记已更新');
        } else {
            const saved = Store.saveNote(note);
            this.showToast('笔记已保存');
            this.navigate('noteDetail', { id: saved.id });
            return;
        }
        this.navigate('personal');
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

    closeModal(e) {
        if (e.target.id === 'modalOverlay') {
            document.getElementById('modalOverlay').classList.remove('show');
        }
    },

    closeSidebar() {
        document.querySelector('.sidebar')?.classList.remove('mobile-open');
    },

    exportData() {
        const data = Store.load();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mentor-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.showToast('导出成功');
    },

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;
        Store.import(file).then(() => {
            this.showToast('数据已导入');
            this.navigate('home');
        }).catch(err => {
            alert('导入失败：' + err.message);
        });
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
        if (!md) return '';
        let html = md;
        // Detect and strip common leading whitespace (from template literal indentation)
        const lines = html.split('\n');
        // Compute indentation for each non-empty line
        const indents = [];
        for (const line of lines) {
            if (!line.trim()) continue;
            const indent = line.length - line.trimStart().length;
            indents.push(indent);
        }
        if (indents.length > 0) {
            // Find the most common indentation (mode)
            const freq = {};
            for (const ind of indents) {
                freq[ind] = (freq[ind] || 0) + 1;
            }
            let modeIndent = 0;
            let maxFreq = 0;
            for (const [ind, count] of Object.entries(freq)) {
                if (count > maxFreq && parseInt(ind) > 0) {
                    maxFreq = count;
                    modeIndent = parseInt(ind);
                }
            }
            // Only strip if the mode indent is > 0 and appears in majority of lines
            if (modeIndent > 0 && maxFreq > indents.length / 2) {
                html = lines.map(l => {
                    const indent = l.length - l.trimStart().length;
                    if (indent >= modeIndent) return l.slice(modeIndent);
                    return l;
                }).join('\n');
            }
        }
        // Code blocks: ```lang ... ```
        html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
        // Inline code: `code`
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        // Headings
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
        html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
        html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
        // Bold and italic
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        // Unordered lists
        html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/^\* (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        // Paragraphs and line breaks
        html = html.replace(/\n\n/g, '</p><p>');
        html = html.replace(/\n/g, '<br>');
        html = '<p>' + html + '</p>';
        html = html.replace(/<p><\/p>/g, '');
        return html;
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());