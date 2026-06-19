// public/site-helper.js
(function () {
  const CONFIG = Object.freeze({
    portalUrl: 'https://web-portal-leisu.com',
    siteName: '雷速',
    keywords: ['雷速', '体育资讯', '即时比分', '赛事动态'],
    placement: 'bottom-right'
  });

  function createBadge(text, color = '#1e88e5') {
    const span = document.createElement('span');
    span.textContent = text;
    span.style.cssText = `
      display: inline-block;
      background: ${color};
      color: #fff;
      border-radius: 12px;
      padding: 2px 8px;
      font-size: 0.75rem;
      margin: 2px 4px 2px 0;
      white-space: nowrap;
    `;
    return span;
  }

  function buildCard() {
    const card = document.createElement('div');
    card.id = '__site_helper_card';

    // header
    const header = document.createElement('div');
    header.textContent = `🔔 ${CONFIG.siteName} 提示`;
    header.style.cssText = `
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: 6px;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 4px;
    `;
    card.appendChild(header);

    // description
    const desc = document.createElement('p');
    desc.textContent = `欢迎访问 ${CONFIG.siteName} 服务门户。`;
    desc.style.margin = '4px 0 8px';
    card.appendChild(desc);

    // keyword badges
    const badgeWrap = document.createElement('div');
    CONFIG.keywords.forEach((kw, idx) => {
      const colors = ['#1e88e5', '#43a047', '#fb8c00', '#8e24aa'];
      badgeWrap.appendChild(createBadge(kw, colors[idx % colors.length]));
    });
    card.appendChild(badgeWrap);

    // link
    const link = document.createElement('a');
    link.href = CONFIG.portalUrl;
    link.textContent = '前往主站 →';
    link.target = '_blank';
    link.style.cssText = `
      display: inline-block;
      margin-top: 8px;
      color: #1565c0;
      text-decoration: none;
      font-weight: 500;
    `;
    link.addEventListener('mouseenter', () => { link.style.textDecoration = 'underline'; });
    link.addEventListener('mouseleave', () => { link.style.textDecoration = 'none'; });
    card.appendChild(link);

    // close button
    const closeBtn = document.createElement('span');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
      position: absolute;
      top: 6px;
      right: 10px;
      cursor: pointer;
      font-size: 1rem;
      color: #999;
      line-height: 1;
    `;
    closeBtn.addEventListener('click', () => { card.remove(); });
    card.appendChild(closeBtn);

    // card base style
    card.style.cssText = `
      position: fixed;
      ${CONFIG.placement === 'bottom-right' ? 'bottom: 20px; right: 20px;' : 'bottom: 20px; left: 20px;'}
      background: #ffffff;
      border: 1px solid #ddd;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.12);
      padding: 16px 20px;
      max-width: 280px;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 0.875rem;
      color: #333;
    `;
    return card;
  }

  function showAccessNotice() {
    const notice = document.createElement('div');
    notice.id = '__site_helper_notice';
    notice.textContent = `您现在正在访问 ${CONFIG.siteName} 官方页面。`;
    notice.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: #fff3cd;
      color: #856404;
      text-align: center;
      padding: 6px 0;
      font-size: 0.8rem;
      z-index: 10000;
      font-family: sans-serif;
      border-bottom: 1px solid #ffc107;
    `;
    document.body.prepend(notice);
    // auto dismiss after 6s
    setTimeout(() => {
      if (notice.parentNode) notice.remove();
    }, 6000);
  }

  function init() {
    if (document.getElementById('__site_helper_card')) return;
    // wait DOM ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(buildCard());
        showAccessNotice();
      });
    } else {
      document.body.appendChild(buildCard());
      showAccessNotice();
    }
  }

  init();
})();