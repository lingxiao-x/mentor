document.addEventListener('DOMContentLoaded', function() {
    initAutoResizeTextareas();
    initConfirmDialogs();
    initAnimatedCounters();
    initSearchHighlight();
});

function initAutoResizeTextareas() {
    document.querySelectorAll('textarea').forEach(function(ta) {
        ta.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    });
}

function initConfirmDialogs() {
    document.querySelectorAll('[data-confirm]').forEach(function(el) {
        el.addEventListener('click', function(e) {
            if (!confirm(this.dataset.confirm)) {
                e.preventDefault();
            }
        });
    });
}

function initAnimatedCounters() {
    document.querySelectorAll('.stat-value').forEach(function(el) {
        var target = parseInt(el.textContent);
        if (!isNaN(target) && target > 0) {
            animateCounter(el, target);
        }
    });
}

function animateCounter(element, target) {
    var duration = 800;
    var start = 0;
    var startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        var timeElapsed = currentTime - startTime;
        var progress = Math.min(timeElapsed / duration, 1);
        var easeOut = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(easeOut * target);
        element.textContent = current.toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(animation);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(animation);
}

function initSearchHighlight() {
    var searchInput = document.querySelector('input[name="keyword"]');
    if (searchInput) {
        var timer;
        searchInput.addEventListener('input', function() {
            clearTimeout(timer);
            timer = setTimeout(function() {
                var form = searchInput.closest('form');
                if (form && form.dataset.autoSubmit === 'true') {
                    form.submit();
                }
            }, 500);
        });
    }
}

function toggleSidebar() {
    document.body.classList.toggle('sidebar-collapsed');
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    var date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
document.addEventListener('DOMContentLoaded', function() {
    initAutoResizeTextareas();
    initConfirmDialogs();
    initAnimatedCounters();
    initSearchHighlight();
});

function initAutoResizeTextareas() {
    document.querySelectorAll('textarea').forEach(function(ta) {
        ta.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    });
}

function initConfirmDialogs() {
    document.querySelectorAll('[data-confirm]').forEach(function(el) {
        el.addEventListener('click', function(e) {
            if (!confirm(this.dataset.confirm)) {
                e.preventDefault();
            }
        });
    });
}

function initAnimatedCounters() {
    document.querySelectorAll('.stat-value').forEach(function(el) {
        var target = parseInt(el.textContent);
        if (!isNaN(target) && target > 0) {
            animateCounter(el, target);
        }
    });
}

function animateCounter(element, target) {
    var duration = 800;
    var start = 0;
    var startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        var timeElapsed = currentTime - startTime;
        var progress = Math.min(timeElapsed / duration, 1);
        var easeOut = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(easeOut * target);
        element.textContent = current.toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(animation);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(animation);
}

function initSearchHighlight() {
    var searchInput = document.querySelector('input[name="keyword"]');
    if (searchInput) {
        var timer;
        searchInput.addEventListener('input', function() {
            clearTimeout(timer);
            timer = setTimeout(function() {
                var form = searchInput.closest('form');
                if (form && form.dataset.autoSubmit === 'true') {
                    form.submit();
                }
            }, 500);
        });
    }
}

function toggleSidebar() {
    document.body.classList.toggle('sidebar-collapsed');
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    var date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;