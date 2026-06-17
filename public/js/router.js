// Vanilla JS Router using History API

class Router {
    constructor(routes) {
        this.routes = routes;
        this.appDiv = document.getElementById('app');
        
        // Listen to popstate event for back/forward navigation
        window.addEventListener('popstate', () => this.handleRoute());
        
        // Intercept link clicks for SPA navigation
        document.body.addEventListener('click', (e) => {
            // Find closest element with data-link or href if it's internal
            const link = e.target.closest('[data-link]');
            if (link) {
                e.preventDefault();
                const path = link.getAttribute('data-link') || link.getAttribute('href');
                this.navigateTo(path);
            }
        });
    }

    navigateTo(path) {
        window.history.pushState(null, null, path);
        this.handleRoute();
    }

    async handleRoute() {
        const path = window.location.pathname;
        
        // Simple route matching
        let match = this.routes.find(r => r.path === path);
        let params = {};

        // Handle dynamic routes like /product/:id
        if (!match) {
            for (let route of this.routes) {
                if (route.path.includes(':')) {
                    const routeRegex = new RegExp('^' + route.path.replace(/:\w+/g, '([^/]+)') + '$');
                    const extract = path.match(routeRegex);
                    if (extract) {
                        match = route;
                        const paramNames = route.path.match(/:\w+/g).map(n => n.substring(1));
                        paramNames.forEach((name, i) => {
                            params[name] = extract[i + 1];
                        });
                        break;
                    }
                }
            }
        }

        if (!match) {
            this.appDiv.innerHTML = Components.Error('404 - Page Not Found');
            return;
        }

        this.appDiv.innerHTML = Components.Loading();
        
        try {
            const html = await match.view(params);
            this.appDiv.innerHTML = html;
        } catch (error) {
            console.error(error);
            this.appDiv.innerHTML = Components.Error('Failed to load page content.');
        }
    }
}
