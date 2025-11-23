function isActiveRoute(currentRoute, routeToCheck) {
    return currentRoute === routeToCheck ? 'active' : '';
}
module.exports = {
    isActiveRoute
};