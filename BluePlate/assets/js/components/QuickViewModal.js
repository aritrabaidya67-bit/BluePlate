function QuickViewModal() {
  return `
    <div class="bp-modal-backdrop" id="quickViewModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="quickViewTitle" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="bp-modal-content quick-view-modal" id="quick-view-content"></div>
      </div>
    </div>`;
}
