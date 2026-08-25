// SPA Client Router for Aldi's Portfolio Website

class PortfolioRouter {
  constructor(routes, defaultRoute = 'home') {
    this.routes = routes;
    this.defaultRoute = defaultRoute;
    this.currentRoute = null;

    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('DOMContentLoaded', () => this.handleRoute());
  }

  getRouteFromHash() {
    const hash = window.location.hash.replace('#/', '').replace('#', '').trim();
    return hash || this.defaultRoute;
  }

  handleRoute() {
    const route = this.getRouteFromHash();
    this.navigateTo(route);
  }

  navigateTo(route) {
    const renderFunc = this.routes[route] || this.routes[this.defaultRoute];
    const mainContainer = document.getElementById('main-content');
    
    if (mainContainer && renderFunc) {
      this.currentRoute = route;
      
      // Update browser history hash without reload if needed
      if (window.location.hash !== `#/${route}`) {
        window.location.hash = `#/${route}`;
      }

      // Render view with smooth transition
      mainContainer.innerHTML = '';
      const viewElement = document.createElement('div');
      viewElement.className = 'page-enter w-full';
      viewElement.innerHTML = renderFunc();
      mainContainer.appendChild(viewElement);

      // Update Nav active classes
      this.updateNavLinks(route);

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger post-render callbacks
      if (window.onViewRendered) {
        window.onViewRendered(route);
      }
    }
  }

  updateNavLinks(activeRoute) {
    const navLinks = document.querySelectorAll('[data-nav-route]');
    navLinks.forEach(link => {
      const targetRoute = link.getAttribute('data-nav-route');
      if (targetRoute === activeRoute) {
        link.classList.add('text-primary', 'font-bold');
        link.classList.remove('text-on-surface-variant');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('text-primary', 'font-bold');
        link.classList.add('text-on-surface-variant');
        link.removeAttribute('aria-current');
      }
    });

    // Also update mobile drawer links if open
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileDrawer && !mobileDrawer.classList.contains('hidden')) {
      mobileDrawer.classList.add('hidden');
    }
  }
}

window.PortfolioRouter = PortfolioRouter;
