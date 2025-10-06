// AI Tools Management Dashboard JavaScript

class AIToolsDashboard {
    constructor() {
        this.tools = [];
        this.categories = [
            'All',
            'AI Assistants',
            'Content Creation',
            'Design',
            'Development',
            'Marketing',
            'Productivity',
            'Research',
            'Video/Audio',
            'Other'
        ];
        this.currentCategory = 'All';
        this.searchQuery = '';
        this.sortBy = 'name';
        this.editingToolId = null;
        
        this.initializeData();
        this.bindEvents();
        this.render();
    }

    initializeData() {
        // Initialize with sample data
        this.tools = [
            {
                id: 1,
                name: "ChatGPT",
                url: "https://chat.openai.com",
                category: "AI Assistants",
                description: "Leading AI assistant for conversations, writing, coding, and analysis tasks",
                status: "active",
                dateAdded: "2024-01-15",
                lastUsed: "2024-10-06"
            },
            {
                id: 2,
                name: "Claude",
                url: "https://claude.ai",
                category: "AI Assistants", 
                description: "Anthropic's AI assistant for detailed analysis and creative writing",
                status: "active",
                dateAdded: "2024-02-20",
                lastUsed: "2024-10-05"
            },
            {
                id: 3,
                name: "Midjourney",
                url: "https://midjourney.com",
                category: "Design",
                description: "AI image generation tool for creating stunning visual art",
                status: "active",
                dateAdded: "2024-01-10",
                lastUsed: "2024-10-04"
            },
            {
                id: 4,
                name: "Notion AI",
                url: "https://notion.com",
                category: "Productivity",
                description: "AI-powered workspace for notes, docs, and project management",
                status: "active",
                dateAdded: "2024-03-01",
                lastUsed: "2024-10-06"
            },
            {
                id: 5,
                name: "Perplexity",
                url: "https://perplexity.ai",
                category: "Research",
                description: "AI-powered search engine with source citations",
                status: "active",
                dateAdded: "2024-02-15",
                lastUsed: "2024-10-05"
            },
            {
                id: 6,
                name: "Canva",
                url: "https://canva.com",
                category: "Design",
                description: "AI-powered graphic design platform with templates and Magic Studio",
                status: "active",
                dateAdded: "2024-01-25",
                lastUsed: "2024-10-03"
            },
            {
                id: 7,
                name: "Synthesia",
                url: "https://synthesia.io", 
                category: "Video/Audio",
                description: "AI video generation with 240+ avatars in 140+ languages",
                status: "active",
                dateAdded: "2024-03-10",
                lastUsed: "2024-10-02"
            },
            {
                id: 8,
                name: "GitHub Copilot",
                url: "https://github.com/features/copilot",
                category: "Development",
                description: "AI coding assistant for faster software development",
                status: "active",
                dateAdded: "2024-02-05",
                lastUsed: "2024-10-06"
            },
            {
                id: 9,
                name: "Grammarly",
                url: "https://grammarly.com",
                category: "Content Creation",
                description: "AI writing and grammar assistant for better communication",
                status: "active",
                dateAdded: "2024-01-30",
                lastUsed: "2024-10-05"
            },
            {
                id: 10,
                name: "Make.com",
                url: "https://make.com",
                category: "Productivity",
                description: "AI automation platform for connecting apps and workflows",
                status: "active",
                dateAdded: "2024-03-15",
                lastUsed: "2024-10-04"
            }
        ];
    }

    bindEvents() {
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderTools();
        });

        // Sort
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.renderTools();
        });

        // Add tool button
        document.getElementById('addToolBtn').addEventListener('click', () => {
            this.openAddToolModal();
        });

        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportTools();
        });

        // Modal events
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('modalOverlay').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeModal();
        });

        // Delete modal events
        document.getElementById('deleteModalOverlay').addEventListener('click', () => {
            this.closeDeleteModal();
        });

        document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
            this.closeDeleteModal();
        });

        document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
            this.confirmDelete();
        });

        // Form submission
        document.getElementById('toolForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveTool();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.openAddToolModal();
            }
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeDeleteModal();
            }
        });
    }

    render() {
        this.renderCategories();
        this.renderStats();
        this.renderTools();
        this.renderRecentActivity();
    }

    renderCategories() {
        const nav = document.getElementById('categoryNav');
        nav.innerHTML = '';

        this.categories.forEach(category => {
            const count = category === 'All' 
                ? this.tools.length 
                : this.tools.filter(tool => tool.category === category).length;

            const item = document.createElement('button');
            item.className = `nav-item ${category === this.currentCategory ? 'nav-item--active' : ''}`;
            item.innerHTML = `
                <span>${category}</span>
                <span class="nav-item__count">${count}</span>
            `;
            item.addEventListener('click', () => {
                this.currentCategory = category;
                this.renderCategories();
                this.renderTools();
                this.updateToolsTitle();
            });
            nav.appendChild(item);
        });
    }

    renderStats() {
        const totalTools = this.tools.length;
        const activeTools = this.tools.filter(tool => tool.status === 'active').length;
        const categoriesUsed = new Set(this.tools.map(tool => tool.category)).size;
        const recentlyAdded = this.tools.filter(tool => {
            const addDate = new Date(tool.dateAdded);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return addDate >= weekAgo;
        }).length;

        // Update sidebar stats
        document.getElementById('totalToolsCount').textContent = totalTools;
        document.getElementById('activeToolsCount').textContent = activeTools;

        // Update dashboard stats
        document.getElementById('dashboardTotalTools').textContent = totalTools;
        document.getElementById('dashboardActiveTools').textContent = activeTools;
        document.getElementById('dashboardCategories').textContent = categoriesUsed;
        document.getElementById('dashboardRecentlyAdded').textContent = recentlyAdded;
    }

    renderTools() {
        const grid = document.getElementById('toolsGrid');
        const emptyState = document.getElementById('emptyState');
        
        let filteredTools = this.getFilteredTools();
        
        if (filteredTools.length === 0) {
            grid.style.display = 'none';
            emptyState.classList.remove('hidden');
            return;
        }

        grid.style.display = 'grid';
        emptyState.classList.add('hidden');

        // Sort tools
        filteredTools = this.sortTools(filteredTools);

        grid.innerHTML = '';
        filteredTools.forEach(tool => {
            const card = this.createToolCard(tool);
            grid.appendChild(card);
        });

        this.updateToolsTitle();
    }

    getFilteredTools() {
        let filtered = this.tools;

        // Filter by category
        if (this.currentCategory !== 'All') {
            filtered = filtered.filter(tool => tool.category === this.currentCategory);
        }

        // Filter by search query
        if (this.searchQuery) {
            filtered = filtered.filter(tool =>
                tool.name.toLowerCase().includes(this.searchQuery) ||
                tool.description.toLowerCase().includes(this.searchQuery) ||
                tool.category.toLowerCase().includes(this.searchQuery)
            );
        }

        return filtered;
    }

    sortTools(tools) {
        return tools.sort((a, b) => {
            switch (this.sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'category':
                    return a.category.localeCompare(b.category);
                case 'dateAdded':
                    return new Date(b.dateAdded) - new Date(a.dateAdded);
                case 'lastUsed':
                    return new Date(b.lastUsed) - new Date(a.lastUsed);
                default:
                    return 0;
            }
        });
    }

    createToolCard(tool) {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <div class="tool-card__header">
                <div class="tool-card__info">
                    <h3 class="tool-card__name">${tool.name}</h3>
                    <span class="tool-card__category">${tool.category}</span>
                </div>
                <div class="tool-card__status">
                    <div class="status-toggle ${tool.status === 'active' ? 'status-toggle--active' : ''}" 
                         onclick="dashboard.toggleToolStatus(${tool.id})">
                        <div class="status-toggle__handle"></div>
                    </div>
                </div>
            </div>
            <p class="tool-card__description">${tool.description}</p>
            <div class="tool-card__footer">
                <div class="tool-card__meta">
                    <div class="tool-card__date">Added: ${this.formatDate(tool.dateAdded)}</div>
                    <div class="tool-card__date">Last used: ${this.formatDate(tool.lastUsed)}</div>
                </div>
                <div class="tool-card__actions">
                    <button class="tool-card__action tool-card__action--primary" 
                            onclick="dashboard.openTool('${tool.url}')" 
                            title="Open tool">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                        </svg>
                    </button>
                    <button class="tool-card__action" 
                            onclick="dashboard.editTool(${tool.id})" 
                            title="Edit tool">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="tool-card__action tool-card__action--danger" 
                            onclick="dashboard.deleteTool(${tool.id})" 
                            title="Delete tool">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"/>
                            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        const recentTools = this.tools
            .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
            .slice(0, 5);

        container.innerHTML = '';
        recentTools.forEach(tool => {
            const item = document.createElement('div');
            item.className = 'recent-item';
            item.innerHTML = `
                <div class="recent-item__name">${tool.name}</div>
                <div class="recent-item__category">${tool.category}</div>
                <div class="recent-item__date">${this.formatDate(tool.dateAdded)}</div>
            `;
            container.appendChild(item);
        });
    }

    updateToolsTitle() {
        const title = document.getElementById('toolsTitle');
        const count = this.getFilteredTools().length;
        title.textContent = `${this.currentCategory} AI Tools (${count})`;
    }

    openAddToolModal() {
        this.editingToolId = null;
        document.getElementById('modalTitle').textContent = 'Add New Tool';
        document.getElementById('saveBtn').textContent = 'Save Tool';
        this.clearForm();
        this.showModal();
    }

    editTool(id) {
        const tool = this.tools.find(t => t.id === id);
        if (!tool) return;

        this.editingToolId = id;
        document.getElementById('modalTitle').textContent = 'Edit Tool';
        document.getElementById('saveBtn').textContent = 'Update Tool';
        
        // Populate form
        document.getElementById('toolName').value = tool.name;
        document.getElementById('toolUrl').value = tool.url;
        document.getElementById('toolCategory').value = tool.category;
        document.getElementById('toolDescription').value = tool.description;
        document.getElementById('toolStatus').checked = tool.status === 'active';

        this.showModal();
    }

    deleteTool(id) {
        const tool = this.tools.find(t => t.id === id);
        if (!tool) return;

        document.getElementById('deleteToolName').textContent = tool.name;
        this.deletingToolId = id;
        this.showDeleteModal();
    }

    confirmDelete() {
        if (this.deletingToolId) {
            this.tools = this.tools.filter(t => t.id !== this.deletingToolId);
            this.render();
            this.closeDeleteModal();
            this.showToast('Tool deleted successfully');
            this.deletingToolId = null;
        }
    }

    saveTool() {
        if (!this.validateForm()) return;

        const name = document.getElementById('toolName').value.trim();
        const url = document.getElementById('toolUrl').value.trim();
        const category = document.getElementById('toolCategory').value;
        const description = document.getElementById('toolDescription').value.trim();
        const status = document.getElementById('toolStatus').checked ? 'active' : 'inactive';

        if (this.editingToolId) {
            // Update existing tool
            const toolIndex = this.tools.findIndex(t => t.id === this.editingToolId);
            if (toolIndex !== -1) {
                this.tools[toolIndex] = {
                    ...this.tools[toolIndex],
                    name,
                    url,
                    category,
                    description,
                    status
                };
                this.showToast('Tool updated successfully');
            }
        } else {
            // Add new tool
            const newTool = {
                id: Math.max(...this.tools.map(t => t.id)) + 1,
                name,
                url,
                category,
                description,
                status,
                dateAdded: new Date().toISOString().split('T')[0],
                lastUsed: new Date().toISOString().split('T')[0]
            };
            this.tools.push(newTool);
            this.showToast('Tool added successfully');
        }

        this.render();
        this.closeModal();
    }

    validateForm() {
        let isValid = true;
        this.clearErrors();

        const name = document.getElementById('toolName').value.trim();
        const url = document.getElementById('toolUrl').value.trim();
        const category = document.getElementById('toolCategory').value;

        if (!name) {
            this.showError('toolNameError', 'Tool name is required');
            isValid = false;
        } else if (this.tools.some(t => t.name === name && t.id !== this.editingToolId)) {
            this.showError('toolNameError', 'Tool name already exists');
            isValid = false;
        }

        if (!url) {
            this.showError('toolUrlError', 'URL is required');
            isValid = false;
        } else {
            try {
                new URL(url);
            } catch {
                this.showError('toolUrlError', 'Please enter a valid URL');
                isValid = false;
            }
        }

        if (!category) {
            this.showError('toolCategoryError', 'Category is required');
            isValid = false;
        }

        return isValid;
    }

    showError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }

    clearErrors() {
        document.getElementById('toolNameError').textContent = '';
        document.getElementById('toolUrlError').textContent = '';
        document.getElementById('toolCategoryError').textContent = '';
    }

    clearForm() {
        document.getElementById('toolForm').reset();
        document.getElementById('toolStatus').checked = true;
        this.clearErrors();
    }

    toggleToolStatus(id) {
        const tool = this.tools.find(t => t.id === id);
        if (tool) {
            tool.status = tool.status === 'active' ? 'inactive' : 'active';
            tool.lastUsed = new Date().toISOString().split('T')[0];
            this.render();
            this.showToast(`Tool ${tool.status === 'active' ? 'activated' : 'deactivated'}`);
        }
    }

    openTool(url) {
        window.open(url, '_blank');
        // Update last used date
        const tool = this.tools.find(t => t.url === url);
        if (tool) {
            tool.lastUsed = new Date().toISOString().split('T')[0];
            this.renderTools();
            this.renderRecentActivity();
        }
    }

    exportTools() {
        const dataStr = JSON.stringify(this.tools, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-tools-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        this.showToast('Tools exported successfully');
    }

    showModal() {
        document.getElementById('toolModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        document.getElementById('toolName').focus();
    }

    closeModal() {
        document.getElementById('toolModal').classList.add('hidden');
        document.body.style.overflow = '';
        this.editingToolId = null;
    }

    showDeleteModal() {
        document.getElementById('deleteModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeDeleteModal() {
        document.getElementById('deleteModal').classList.add('hidden');
        document.body.style.overflow = '';
        this.deletingToolId = null;
    }

    showToast(message) {
        const toast = document.getElementById('successToast');
        document.getElementById('toastMessage').textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
}

// Initialize the dashboard when the page loads
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new AIToolsDashboard();
});