
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/vpi"
  },
  {
    "renderMode": 2,
    "route": "/home"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1152, hash: 'a7d00ea77478739f4e18da91efd4c3046b4d8f4269898ba2cef262ed3f3e22f8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1396, hash: '1e34db781fc8cad85755e1d0f4b69dda28fd3e4e699857097058b05335ff020f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'home/index.html': {size: 77369, hash: '84eac016171cf01179cbc077d18e3dc9518e67dc3b16f9ce19cc7f60db8c6861', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'vpi/index.html': {size: 157790, hash: '12e34b58552964421de47b6460304ed03fad6316b2ab33cca5a59aa3309eb33b', text: () => import('./assets-chunks/vpi_index_html.mjs').then(m => m.default)},
    'styles-F4ZASM7J.css': {size: 13552, hash: 'df511xux920', text: () => import('./assets-chunks/styles-F4ZASM7J_css.mjs').then(m => m.default)}
  },
};
