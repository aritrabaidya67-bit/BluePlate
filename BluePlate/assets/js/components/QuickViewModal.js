function QuickViewModal() {
  return `
    <div class="bp-modal-backdrop" id="quickViewModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="quickViewTitle" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="card bp-surface border bp-hairline rounded-4 shadow overflow-hidden" id="quick-view-content"></div>
      </div>
    </div>`;
}