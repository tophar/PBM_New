declare global {
  interface Window {
    ChatWidget?: { open?: () => void };
    chatWidget?: { open?: () => void };
    SupportWidget?: { open?: () => void };
  }
}

function tryOpenWidgetOnce(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  if (typeof window.ChatWidget?.open === 'function') {
    window.ChatWidget.open();
    return true;
  }
  if (typeof window.chatWidget?.open === 'function') {
    window.chatWidget.open();
    return true;
  }
  if (typeof window.SupportWidget?.open === 'function') {
    window.SupportWidget.open();
    return true;
  }

  // Check Shadow DOM host used by DPAnalytics Chat Widget
  const host = document.getElementById('__chat-widget-host__');
  if (host?.shadowRoot) {
    const panel = host.shadowRoot.getElementById('cw-panel');
    if (panel?.classList.contains('is-open')) {
      return true;
    }
    const launcher = host.shadowRoot.getElementById('cw-launcher') as HTMLElement | null;
    if (launcher) {
      launcher.click();
      return true;
    }
  }

  // Fallback light-DOM selectors
  const fallbackSelectors = [
    '#cw-launcher',
    '[data-chat-widget-launcher]',
    '.cw-launcher',
    'button[aria-label*="chat widget" i]',
    'button[aria-label*="open chat" i]',
  ];
  for (const selector of fallbackSelectors) {
    const el = document.querySelector<HTMLElement>(selector);
    if (el) {
      el.click();
      return true;
    }
  }

  return false;
}

export function openSupportWidget(): boolean {
  if (tryOpenWidgetOnce()) {
    return true;
  }

  if (typeof window !== 'undefined') {
    window.setTimeout(() => {
      tryOpenWidgetOnce();
    }, 400);
  }

  return false;
}
