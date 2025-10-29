const sidebar = document.querySelector(".sidebar");
const sidebarToggler = document.querySelector(".sidebar-toggler");
const menuToggler = document.querySelector(".menu-toggler");
// Ensure these heights match the CSS sidebar height values
let collapsedSidebarHeight = "56px"; // Height in mobile view (collapsed)
let fullSidebarHeight = "100vh"; // Height in larger screen

// Set initial state - if window is narrow, don't allow collapsed state on load
if (window.innerWidth < 1024) {
  sidebar.classList.remove("collapsed");
}

// Toggle sidebar's collapsed state
sidebarToggler.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  
  // Update toggle icon
  const toggleIcon = sidebarToggler.querySelector(".sidebar-toggle-icon");
  const isCollapsed = sidebar.classList.contains("collapsed");
  
  if (isCollapsed) {
    toggleIcon.className = "ph ph-caret-right sidebar-toggle-icon"; // Arrow pointing right when collapsed
    // Close all submenus when sidebar is collapsed
    closeAllSubmenus();
  } else {
    toggleIcon.className = "ph ph-caret-left sidebar-toggle-icon"; // Arrow pointing left when expanded
  }
  
  // Save state to localStorage for persistence
  localStorage.setItem("sidebarCollapsed", isCollapsed);
});

// Update sidebar height and menu toggle state
const toggleMenu = (isMenuActive) => {
  sidebar.style.height = isMenuActive ? `${sidebar.scrollHeight}px` : collapsedSidebarHeight;
  sidebar.style.overflowX = "hidden"; // Ensure no horizontal scroll
  
  // Using Phosphor Icons now
  if (isMenuActive) {
    menuToggler.querySelector(".mobile-menu-icon").className = "ph ph-x mobile-menu-icon"; // X icon for "close"
  } else {
    menuToggler.querySelector(".mobile-menu-icon").className = "ph ph-list mobile-menu-icon"; // Menu icon for "menu"
  }
}

// Toggle menu-active class and adjust height
menuToggler.addEventListener("click", () => {
  toggleMenu(sidebar.classList.toggle("menu-active"));
});

// Debounce function to improve scroll performance
function debounce(func, wait = 10) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Adjust sidebar height on window resize with debounce for better performance
window.addEventListener("resize", debounce(() => {
  const toggleIcon = sidebarToggler.querySelector(".sidebar-toggle-icon");
  
  if (window.innerWidth >= 1024) {
    sidebar.style.height = fullSidebarHeight;
    
    // Restore collapsed state from localStorage if we're on desktop
    const savedState = localStorage.getItem("sidebarCollapsed");
    if (savedState === "true") {
      sidebar.classList.add("collapsed");
      toggleIcon.className = "ph ph-caret-right sidebar-toggle-icon";
    } else {
      toggleIcon.className = "ph ph-caret-left sidebar-toggle-icon";
    }
  } else {
    sidebar.classList.remove("collapsed");
    sidebar.style.height = "auto";
    toggleIcon.className = "ph ph-caret-left sidebar-toggle-icon"; // Reset to default on mobile
    toggleMenu(sidebar.classList.contains("menu-active"));
  }
}, 100));

// Restore collapsed state from localStorage on page load (desktop only)
document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth >= 1024) {
    const savedState = localStorage.getItem("sidebarCollapsed");
    const toggleIcon = sidebarToggler.querySelector(".sidebar-toggle-icon");
    
    if (savedState === "true") {
      sidebar.classList.add("collapsed");
      toggleIcon.className = "ph ph-caret-right sidebar-toggle-icon";
    } else {
      toggleIcon.className = "ph ph-caret-left sidebar-toggle-icon";
    }
  }
});

// =========================== SUBMENU FUNCTIONALITY ===========================

// Close all submenus function
function closeAllSubmenus() {
  const submenus = document.querySelectorAll('.submenu');
  const submenuItems = document.querySelectorAll('.has-submenu');
  
  submenus.forEach(submenu => {
    submenu.classList.remove('expanded');
  });
  
  submenuItems.forEach(item => {
    item.classList.remove('expanded');
  });
}

// Initialize submenu functionality
function initSubmenus() {
  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  
  submenuToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const navItem = toggle.closest('.nav-item');
      const submenu = navItem.querySelector('.submenu');
      const isExpanded = navItem.classList.contains('expanded');
      
      // Close all other submenus first
      const allNavItems = document.querySelectorAll('.has-submenu');
      allNavItems.forEach(item => {
        if (item !== navItem) {
          item.classList.remove('expanded');
          const otherSubmenu = item.querySelector('.submenu');
          if (otherSubmenu) {
            otherSubmenu.classList.remove('expanded');
          }
        }
      });
      
      // Toggle current submenu
      if (isExpanded) {
        navItem.classList.remove('expanded');
        submenu.classList.remove('expanded');
      } else {
        navItem.classList.add('expanded');
        submenu.classList.add('expanded');
      }
    });
  });
}

// Initialize submenus on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initSubmenus();
});

// Close submenus when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.has-submenu')) {
    closeAllSubmenus();
  }
});

// =========================== COMPONENT FUNCTIONS ===========================

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Password Toggle
function togglePassword(button) {
    const input = button.previousElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'ph ph-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'ph ph-eye';
    }
}

// Notification System
function showNotification(type, message) {
    const container = document.getElementById('notificationContainer');
    if (!container) {
        // Create notification container if it doesn't exist
        const newContainer = document.createElement('div');
        newContainer.id = 'notificationContainer';
        newContainer.className = 'notification-container';
        document.body.appendChild(newContainer);
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = 'ph-check-circle';
    if (type === 'warning') icon = 'ph-warning';
    if (type === 'danger') icon = 'ph-x-circle';
    if (type === 'info') icon = 'ph-info';
    
    notification.innerHTML = `
        <i class="ph ${icon}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="margin-left: auto; background: none; border: none; color: var(--text-muted); cursor: pointer;">
            <i class="ph ph-x"></i>
        </button>
    `;
    
    const finalContainer = document.getElementById('notificationContainer');
    finalContainer.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Badge Update Function
function updateBadge(elementId, count) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Look for badge in parent container (new structure)
    const container = element.closest('.badge-demo');
    if (!container) return;
    
    const badge = container.querySelector('.badge');
    if (count > 0) {
        if (badge) {
            badge.textContent = count > 99 ? '99+' : count;
        } else {
            // Create badge if it doesn't exist
            const newBadge = document.createElement('span');
            newBadge.className = 'badge badge-danger';
            newBadge.textContent = count > 99 ? '99+' : count;
            container.appendChild(newBadge);
        }
    } else {
        if (badge) {
            badge.remove();
        }
    }
}

// Form Validation Functions
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Table Functions
function selectAllRows(checkbox) {
    const table = checkbox.closest('table');
    const rowCheckboxes = table.querySelectorAll('tbody input[type="checkbox"]');
    
    rowCheckboxes.forEach(cb => {
        cb.checked = checkbox.checked;
    });
}

function getSelectedRows(tableId) {
    const table = document.getElementById(tableId);
    if (!table) return [];
    
    const selectedCheckboxes = table.querySelectorAll('tbody input[type="checkbox"]:checked');
    return Array.from(selectedCheckboxes).map(cb => cb.closest('tr'));
}

// Alert Close Function
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('alert-close') || e.target.parentElement.classList.contains('alert-close')) {
        const alert = e.target.closest('.alert');
        if (alert) {
            alert.style.opacity = '0';
            setTimeout(() => alert.remove(), 300);
        }
    }
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            const modalId = activeModal.id;
            closeModal(modalId);
        }
    }
});

// Auto-resize textareas
document.addEventListener('input', function(e) {
    if (e.target.tagName === 'TEXTAREA' && e.target.classList.contains('auto-resize')) {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
    }
});

// Copy to clipboard function
function copyToClipboard(text, successMessage = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('success', successMessage);
    }).catch(() => {
        showNotification('danger', 'Failed to copy to clipboard');
    });
}

// Format number with badges
function formatCount(count) {
    if (count < 1000) return count.toString();
    if (count < 1000000) return (count / 1000).toFixed(1) + 'K';
    return (count / 1000000).toFixed(1) + 'M';
}

// Loading state management
function setLoading(element, isLoading) {
    if (isLoading) {
        element.disabled = true;
        const originalText = element.innerHTML;
        element.dataset.originalText = originalText;
        element.innerHTML = '<i class="ph ph-spinner-gap btn-loading"></i> Loading...';
    } else {
        element.disabled = false;
        element.innerHTML = element.dataset.originalText || element.innerHTML;
    }
}

// Pagination Functions
function createPagination(containerId, currentPage, totalPages, onPageChange) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const pagination = document.createElement('div');
    pagination.className = 'pagination';
    
    // Info section
    const info = document.createElement('div');
    info.className = 'pagination-info';
    info.textContent = `Page ${currentPage} of ${totalPages}`;
    
    // Controls section
    const controls = document.createElement('div');
    controls.className = 'pagination-controls';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = `pagination-btn ${currentPage === 1 ? 'disabled' : ''}`;
    prevBtn.innerHTML = '<i class="ph ph-caret-left"></i>';
    prevBtn.onclick = () => currentPage > 1 && onPageChange(currentPage - 1);
    
    controls.appendChild(prevBtn);
    
    // Page buttons
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    
    if (endPage - startPage + 1 < maxVisible) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    // First page
    if (startPage > 1) {
        const firstBtn = document.createElement('button');
        firstBtn.className = 'pagination-btn';
        firstBtn.textContent = '1';
        firstBtn.onclick = () => onPageChange(1);
        controls.appendChild(firstBtn);
        
        if (startPage > 2) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            controls.appendChild(dots);
        }
    }
    
    // Visible page buttons
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => onPageChange(i);
        controls.appendChild(pageBtn);
    }
    
    // Last page
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.className = 'pagination-dots';
            dots.textContent = '...';
            controls.appendChild(dots);
        }
        
        const lastBtn = document.createElement('button');
        lastBtn.className = 'pagination-btn';
        lastBtn.textContent = totalPages;
        lastBtn.onclick = () => onPageChange(totalPages);
        controls.appendChild(lastBtn);
    }
    
    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = `pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`;
    nextBtn.innerHTML = '<i class="ph ph-caret-right"></i>';
    nextBtn.onclick = () => currentPage < totalPages && onPageChange(currentPage + 1);
    
    controls.appendChild(nextBtn);
    
    pagination.appendChild(info);
    pagination.appendChild(controls);
    
    container.innerHTML = '';
    container.appendChild(pagination);
}

// Table pagination handler
function handleTablePagination(tableId, currentPage, itemsPerPage, totalItems) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, totalItems);
    
    // Update pagination info
    const paginationInfo = document.querySelector(`#${tableId} .pagination-info`);
    if (paginationInfo) {
        paginationInfo.textContent = `Showing ${start}-${end} of ${totalItems} entries`;
    }
    
    // Update active page button
    const pageButtons = document.querySelectorAll(`#${tableId} .pagination-btn`);
    pageButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent == currentPage) {
            btn.classList.add('active');
        }
    });
}

// Badge management improvement
function setBadgeCount(elementId, count) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Look for badge in parent container (new structure)
    const container = element.closest('.badge-demo');
    if (!container) return;
    
    let badge = container.querySelector('.badge');
    
    if (count > 0) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'badge badge-danger';
            container.appendChild(badge);
        }
        badge.textContent = count > 99 ? '99+' : count.toString();
        badge.style.display = 'flex';
    } else {
        if (badge) {
            badge.style.display = 'none';
        }
    }
}

// Enhanced notification system
function createNotification(type, title, message, duration = 5000) {
    let container = document.getElementById('notificationContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = 'ph-check-circle';
    if (type === 'warning') icon = 'ph-warning';
    if (type === 'danger') icon = 'ph-x-circle';
    if (type === 'info') icon = 'ph-info';
    
    notification.innerHTML = `
        <i class="ph ${icon}"></i>
        <div>
            <strong>${title}</strong>
            <div style="font-size: 0.875rem; opacity: 0.9;">${message}</div>
        </div>
        <button onclick="this.parentElement.remove()" style="margin-left: auto; background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem;">
            <i class="ph ph-x"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    
    if (duration > 0) {
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
    
    return notification;
}