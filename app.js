// Creditcoin & Spacecoin Documentation App JavaScript

class DocumentationApp {
    constructor() {
        this.currentSection = 'landing';
        this.searchData = this.buildSearchIndex();
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupSearch();
        this.setupThemeToggle();
        this.setupCodeBlocks();
        this.setupTutorialProgress();
        this.setupFeatureCards();
        this.loadTheme();
        this.highlightActiveNav();
    }

    // Navigation Setup
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item[data-target]');
        const featureCards = document.querySelectorAll('.feature-card[data-target]');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const target = item.getAttribute('data-target');
                this.navigateToSection(target);
            });
        });

        featureCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const target = card.getAttribute('data-target');
                this.navigateToSection(target);
            });
        });

        // Handle parent nav items
        const parentItems = document.querySelectorAll('.nav-item--parent:not([data-target])');
        parentItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleNavSection(item);
            });
        });
    }

    navigateToSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => section.classList.remove('active'));

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            this.highlightActiveNav();
            
            // Scroll to top of main content
            const mainContent = document.getElementById('mainContent');
            mainContent.scrollTop = 0;
            
            // Update URL hash
            window.location.hash = sectionId;
        }
    }

    highlightActiveNav() {
        // Remove active class from all nav items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));

        // Add active class to current section
        const activeItem = document.querySelector(`.nav-item[data-target="${this.currentSection}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
            
            // Expand parent section if needed
            const parentSection = activeItem.closest('.nav-item--parent');
            if (parentSection && !parentSection.hasAttribute('data-target')) {
                this.expandNavSection(parentSection);
            }
        }
    }

    toggleNavSection(parentItem) {
        const children = parentItem.querySelector('.nav-children');
        if (children) {
            const isExpanded = children.style.display !== 'none';
            children.style.display = isExpanded ? 'none' : 'flex';
            
            // Update arrow indicator if present
            const arrow = parentItem.querySelector('.nav-arrow');
            if (arrow) {
                arrow.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(90deg)';
            }
        }
    }

    expandNavSection(parentItem) {
        const children = parentItem.querySelector('.nav-children');
        if (children) {
            children.style.display = 'flex';
        }
    }

    // Search Functionality
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        let searchTimeout;

        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value);
            }, 300);
        });

        // Handle search on enter
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.performSearch(e.target.value);
            }
        });
    }

    buildSearchIndex() {
        return {
            'creditcoin': {
                keywords: ['creditcoin', 'ctc', 'evm', 'ethereum', 'smart contract', 'universal', 'cross-chain', 'layer 1'],
                section: 'creditcoin-overview',
                title: 'Creditcoin Network'
            },
            'usc': {
                keywords: ['universal smart contract', 'usc', 'cross-chain', 'oracle', 'prover'],
                section: 'creditcoin-usc',
                title: 'Universal Smart Contracts'
            },
            'spacecoin': {
                keywords: ['spacecoin', 'space', 'satellite', 'depin', 'infrastructure', 'leo'],
                section: 'spacecoin-overview',
                title: 'Spacecoin Network'
            },
            'depin': {
                keywords: ['depin', 'decentralized', 'infrastructure', 'physical', 'satellite', 'rewards'],
                section: 'spacecoin-depin',
                title: 'DePIN Architecture'
            },
            'setup': {
                keywords: ['setup', 'install', 'metamask', 'wallet', 'testnet', 'configuration'],
                section: 'creditcoin-setup',
                title: 'Getting Started'
            },
            'bridge': {
                keywords: ['bridge', 'cross-chain', 'transfer', 'token', 'interoperability'],
                section: 'cross-chain',
                title: 'Cross-Chain Development'
            },
            'tutorial': {
                keywords: ['tutorial', 'guide', 'learn', 'example', 'development'],
                section: 'tutorials',
                title: 'Tutorials & Guides'
            },
            'tools': {
                keywords: ['tools', 'hardhat', 'remix', 'metamask', 'development', 'sdk'],
                section: 'developer-tools',
                title: 'Developer Tools'
            }
        };
    }

    performSearch(query) {
        if (!query || query.length < 2) {
            this.clearSearchResults();
            return;
        }

        const results = [];
        const lowerQuery = query.toLowerCase();

        Object.entries(this.searchData).forEach(([key, data]) => {
            const matches = data.keywords.some(keyword => 
                keyword.toLowerCase().includes(lowerQuery)
            );
            
            if (matches || data.title.toLowerCase().includes(lowerQuery)) {
                results.push(data);
            }
        });

        this.displaySearchResults(results, query);
    }

    displaySearchResults(results, query) {
        // Remove existing search results
        this.clearSearchResults();

        if (results.length === 0) {
            return;
        }

        // Navigate to first result if only one match
        if (results.length === 1) {
            this.navigateToSection(results[0].section);
            return;
        }

        // Create search results dropdown
        const searchContainer = document.querySelector('.search-container');
        const dropdown = document.createElement('div');
        dropdown.className = 'search-results';
        dropdown.innerHTML = results.map(result => `
            <div class="search-result-item" data-section="${result.section}">
                <strong>${result.title}</strong>
                <small>Click to navigate</small>
            </div>
        `).join('');

        searchContainer.appendChild(dropdown);

        // Add click handlers
        dropdown.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const section = item.getAttribute('data-section');
                this.navigateToSection(section);
                this.clearSearchResults();
            });
        });
    }

    clearSearchResults() {
        const existing = document.querySelector('.search-results');
        if (existing) {
            existing.remove();
        }
    }

    // Theme Toggle
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-color-scheme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update button text
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = savedTheme || (prefersDark ? 'dark' : 'light');
        
        document.documentElement.setAttribute('data-color-scheme', theme);
        
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // Code Block Functionality
    setupCodeBlocks() {
        const copyButtons = document.querySelectorAll('.copy-btn');
        
        copyButtons.forEach(button => {
            button.addEventListener('click', async () => {
                const code = button.getAttribute('data-copy');
                
                try {
                    await navigator.clipboard.writeText(code);
                    this.showCopySuccess(button);
                } catch (err) {
                    // Fallback for older browsers
                    this.fallbackCopyToClipboard(code, button);
                }
            });
        });
    }

    async showCopySuccess(button) {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }

    fallbackCopyToClipboard(text, button) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showCopySuccess(button);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
        
        document.body.removeChild(textArea);
    }

    // Tutorial Progress Tracking
    setupTutorialProgress() {
        const tutorialCards = document.querySelectorAll('.tutorial-card');
        
        tutorialCards.forEach((card, index) => {
            const steps = card.querySelectorAll('.tutorial-steps-preview li');
            const progressBar = card.querySelector('.progress-fill');
            const progressText = card.querySelector('.progress-text');
            
            // Load saved progress
            const savedProgress = this.loadTutorialProgress(index);
            this.updateTutorialProgress(card, savedProgress, steps.length);
            
            // Add click handlers to steps
            steps.forEach((step, stepIndex) => {
                step.addEventListener('click', () => {
                    const newProgress = stepIndex + 1;
                    this.saveTutorialProgress(index, newProgress);
                    this.updateTutorialProgress(card, newProgress, steps.length);
                });
                
                // Add cursor pointer
                step.style.cursor = 'pointer';
                step.title = 'Click to mark as completed';
            });
        });
    }

    updateTutorialProgress(card, completedSteps, totalSteps) {
        const progressBar = card.querySelector('.progress-fill');
        const progressText = card.querySelector('.progress-text');
        const steps = card.querySelectorAll('.tutorial-steps-preview li');
        
        const percentage = (completedSteps / totalSteps) * 100;
        progressBar.style.width = `${percentage}%`;
        
        if (completedSteps === 0) {
            progressText.textContent = 'Not started';
        } else if (completedSteps === totalSteps) {
            progressText.textContent = 'Completed';
        } else {
            progressText.textContent = `${completedSteps}/${totalSteps} steps`;
        }
        
        // Update step visual indicators
        steps.forEach((step, index) => {
            if (index < completedSteps) {
                step.style.textDecoration = 'line-through';
                step.style.opacity = '0.6';
            } else {
                step.style.textDecoration = 'none';
                step.style.opacity = '1';
            }
        });
    }

    saveTutorialProgress(tutorialIndex, progress) {
        const progressData = JSON.parse(localStorage.getItem('tutorialProgress') || '{}');
        progressData[tutorialIndex] = progress;
        localStorage.setItem('tutorialProgress', JSON.stringify(progressData));
    }

    loadTutorialProgress(tutorialIndex) {
        const progressData = JSON.parse(localStorage.getItem('tutorialProgress') || '{}');
        return progressData[tutorialIndex] || 0;
    }

    // Feature Cards Interaction
    setupFeatureCards() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(-2px)';
            });
        });
    }

    // Utility Methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Handle initial navigation from URL hash
    handleInitialNavigation() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            this.navigateToSection(hash);
        }
    }

    // Add network status indicators
    addNetworkStatusIndicators() {
        const statusIndicators = document.querySelectorAll('.status');
        
        statusIndicators.forEach(indicator => {
            // Add pulsing animation for live status
            if (indicator.classList.contains('status--success')) {
                indicator.style.animation = 'pulse 2s infinite';
            }
        });
    }

    // Initialize tooltips for interactive elements
    initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[title]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.getAttribute('title'));
            });
            
            element.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
    }

    hideTooltip() {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }
}

// CSS for dynamic elements
const dynamicStyles = `
    .search-results {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-base);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        max-height: 300px;
        overflow-y: auto;
        margin-top: var(--space-4);
    }

    .search-result-item {
        padding: var(--space-12);
        border-bottom: 1px solid var(--color-border);
        cursor: pointer;
        transition: background var(--duration-fast) var(--ease-standard);
    }

    .search-result-item:hover {
        background: var(--color-secondary);
    }

    .search-result-item:last-child {
        border-bottom: none;
    }

    .search-result-item strong {
        display: block;
        color: var(--color-text);
        font-size: var(--font-size-sm);
        margin-bottom: var(--space-4);
    }

    .search-result-item small {
        color: var(--color-text-secondary);
        font-size: var(--font-size-xs);
    }

    .tooltip {
        position: absolute;
        background: var(--color-charcoal-800);
        color: var(--color-white);
        padding: var(--space-8) var(--space-12);
        border-radius: var(--radius-sm);
        font-size: var(--font-size-xs);
        z-index: 1000;
        pointer-events: none;
        transform: translateX(-50%);
        box-shadow: var(--shadow-md);
    }

    .tooltip:after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 4px solid transparent;
        border-top-color: var(--color-charcoal-800);
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    @media (max-width: 768px) {
        .search-results {
            position: fixed;
            top: 60px;
            left: var(--space-16);
            right: var(--space-16);
            width: auto;
        }
    }
`;

// Add dynamic styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new DocumentationApp();
    
    // Handle browser navigation
    window.addEventListener('hashchange', () => {
        app.handleInitialNavigation();
    });
    
    // Handle initial load with hash
    app.handleInitialNavigation();
    
    // Add network status indicators
    app.addNetworkStatusIndicators();
    
    // Initialize tooltips
    app.initializeTooltips();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }
        
        // Escape to clear search
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('searchInput');
            if (document.activeElement === searchInput) {
                searchInput.value = '';
                app.clearSearchResults();
                searchInput.blur();
            }
        }
    });
    
    console.log('Creditcoin & Spacecoin Documentation App initialized successfully!');
});