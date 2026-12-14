import { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { OrderStatusBadge } from '../ui/Badge';
import { ORDER_STATUSES } from '../../utils/constants';
import { formatDateTimeId, formatOrderAddress, formatRupiah } from '../../utils/format';

export function OrderDetailModal({ order, isOpen, onClose, onStatusUpdate }) {
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState('');

  useEffect(() => {
    if (order) {
      setSelectedStatus(order.status);
      setUpdateError('');
    }
  }, [order]);

  if (!order) return null;

  const handleSaveStatus = async () => {
    if (!onStatusUpdate || !selectedStatus || selectedStatus === order.status) return;
    setIsUpdating(true);
    setUpdateError('');
    try {
      await onStatusUpdate(order.id, selectedStatus);
    } catch (err) {
      setUpdateError(err.message || 'Gagal memperbarui status pesanan.');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      subtitle="Detail Pesanan"
      title={order.order_code}
      closeLabel="Tutup detail pesanan"
    >
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">Pelanggan</span>
          <span className="font-title text-title-md text-primary text-right">
            {order.customer_name}
          </span>
        </div>

        <div className="flex justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">WhatsApp</span>
          <span className="font-mono text-mono-sm text-primary tabular-nums">
            {order.whatsapp_number}
          </span>
        </div>

        <div className="flex justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">Tanggal Pesanan</span>
          <span className="font-body text-body-sm text-primary tabular-nums">
            {formatDateTimeId(order.created_at)}
          </span>
        </div>

        <div className="flex justify-between items-center gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">Status Saat Ini</span>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-variant">
          <span className="font-label text-label-sm text-on-surface-variant">Item Pesanan</span>
          <div className="flex flex-col gap-1">
            {(order.items || []).map((item) => (
              <div key={item.id || item.product_id} className="flex justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-primary">
                  {item.quantity}x {item.product_name}
                </span>
                <span className="font-body text-body-sm text-primary tabular-nums shrink-0">
                  {formatRupiah(item.subtotal)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-variant">
          <span className="font-label text-label-sm text-on-surface-variant">
            Alamat Pengantaran
          </span>
          <span className="font-body text-body-sm text-primary">
            {formatOrderAddress(order)}
          </span>
          {order.latitude && order.longitude && (
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Koordinat: {order.latitude}, {order.longitude}
            </span>
          )}
        </div>

        {order.notes && (
          <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-variant">
            <span className="font-label text-label-sm text-on-surface-variant">Catatan</span>
            <span className="font-body text-body-sm text-primary">{order.notes}</span>
          </div>
        )}

        <div className="flex justify-between items-baseline pt-gutter-sm border-t border-outline-variant">
          <span className="font-title text-title-md text-primary">Total Harga</span>
          <span className="font-title text-title-lg text-primary tabular-nums">
            {formatRupiah(order.total_amount)}
          </span>
        </div>

        {onStatusUpdate && (
          <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-sm">
            <label htmlFor="modal-status-select" className="font-label text-label-sm text-primary">
              Ubah Status Pesanan
            </label>
            <div className="flex flex-col sm:flex-row gap-gutter-sm">
              <select
                id="modal-status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="flex-1 min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={isUpdating || selectedStatus === order.status}
                onClick={handleSaveStatus}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-sm px-5 py-2 rounded-full hover:bg-secondary hover:text-on-secondary disabled:opacity-50 transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  save
                </span>
                <span>{isUpdating ? 'Menyimpan...' : 'Simpan Status'}</span>
              </button>
            </div>
            {updateError && (
              <p role="alert" className="font-body text-body-sm text-error">
                {updateError}
              </p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
