export const THEME_STORAGE_KEY = 'portfolio-theme'

/**
 * Runs in <head> before paint so the page never flashes the wrong theme.
 * Order: ?theme= param, then the session's saved choice, then dark.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var q=new URLSearchParams(location.search);var m=q.get('theme');d.dataset.theme=m==='light'||m==='dark'?m:sessionStorage.getItem('${THEME_STORAGE_KEY}')==='light'?'light':'dark'}catch(e){d.dataset.theme='dark'}})()`
