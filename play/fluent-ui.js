// Microsoft Fluent UI Web Components 3.1.3 (Fluent 2).
// The official browser bundle registers controls and exposes Fluent.setTheme.
(() => {
  window.PodcastedTheme.apply();

  // v3.1.3 has no dropdown control CSS part. Style these triggers in their shadow roots.
  customElements.whenDefined('fluent-dropdown').then(() => {
    const picker = document.getElementById('playbackRate');
    const styles = document.createElement('style');
    styles.textContent = '.control { min-width: 0 !important; padding: 4px !important; background: transparent !important; box-shadow: none !important; gap: 4px; font-size: var(--rate-font-size, 14px) !important; font-weight: 500; line-height: 24px; }';
    picker.shadowRoot.appendChild(styles);

    const sort = document.getElementById('episodeSort');
    const sortStyles = document.createElement('style');
    sortStyles.textContent = `
      :host .control {
        height: 100%;
        min-width: 0;
        align-items: center;
        padding: 0 12px;
        border: 0;
        background: transparent;
        box-shadow: none;
        outline: none;
      }
      :host .control::before, :host .control::after { display: none; }
    `;
    sort.shadowRoot.appendChild(sortStyles);
  });
})();
