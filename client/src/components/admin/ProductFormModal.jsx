import { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { PRODUCT_IMAGE_PRESETS, STITCH_IMAGES } from '../../utils/constants';

export function ProductFormModal({ isOpen, onClose, initialProduct, onSave }) {
  const isEdit = Boolean(initialProduct);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('nonkombinasi');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(STITCH_IMAGES.cokelatKlasik);
  const [isAvailable, setIsAvailable] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialProduct) {
      setName(initialProduct.name || '');
      setCategory(initialProduct.category || 'nonkombinasi');
      setPrice(String(initialProduct.price ?? ''));
      setDescription(initialProduct.description || '');
      setImageUrl(initialProduct.image_url || STITCH_IMAGES.cokelatKlasik);
      setIsAvailable(initialProduct.is_available !== false);
    } else {
      setName('');
      setCategory('nonkombinasi');
      setPrice('');
      setDescription('');
      setImageUrl(STITCH_IMAGES.cokelatKlasik);
      setIsAvailable(true);
    }
    setError('');
  }, [isOpen, initialProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const numericPrice = Number(price);
    if (!Number.isSafeInteger(numericPrice) || numericPrice < 0) {
      setError('Harga harus berupa bilangan bulat 0 atau lebih.');
      return;
    }

    setIsSaving(true);
    try {
      await onSave(
        {
          name: name.trim(),
          category,
          price: numericPrice,
          description: description.trim(),
          image_url: imageUrl.trim() || null,
          is_available: isAvailable,
        },
        initialProduct?.id
      );
      onClose();
    } catch (err) {
      setError(err.message || 'Gagal menyimpan produk.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Produk' : 'Tambah Produk Baru'}
      closeLabel="Tutup form produk"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        {error && (
          <div role="alert" className="bg-surface-container-low border border-error rounded p-gutter-sm text-error font-body text-body-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="form-product-name" className="font-label text-label-sm text-primary">
            Nama Produk
          </label>
          <input
            id="form-product-name"
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Martabak Cokelat Keju"
            className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="form-product-category" className="font-label text-label-sm text-primary">
              Kategori
            </label>
            <select
              id="form-product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="nonkombinasi">Non-Kombinasi</option>
              <option value="kombinasi">Kombinasi</option>
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="form-product-price" className="font-label text-label-sm text-primary">
              Harga (Rupiah)
            </label>
            <div className="relative">
              <span className="font-title text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                Rp
              </span>
              <input
                id="form-product-price"
                type="number"
                min="0"
                step="500"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="25000"
                className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded pl-11 pr-3.5 py-2.5 font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="form-product-description" className="font-label text-label-sm text-primary">
            Deskripsi
          </label>
          <textarea
            id="form-product-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Deskripsi singkat isian dan rasa martabak..."
            className="w-full bg-surface-container border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="form-product-preset" className="font-label text-label-sm text-primary">
            Gambar Produk (Preset Stitch atau URL Kustom)
          </label>
          <div className="flex items-center gap-gutter-sm">
            <img
              src={imageUrl || STITCH_IMAGES.cokelatKlasik}
              alt="Pratinjau gambar produk"
              width="56"
              height="56"
              className="w-14 h-14 rounded object-cover border border-outline-variant shrink-0 bg-surface-container-low"
            />
            <div className="flex-1 flex flex-col gap-gutter-xs">
              <select
                id="form-product-preset"
                value={
                  PRODUCT_IMAGE_PRESETS.some((p) => p.url === imageUrl) ? imageUrl : ''
                }
                onChange={(e) => {
                  if (e.target.value) setImageUrl(e.target.value);
                }}
                className="w-full bg-surface-container border border-outline-variant rounded px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="">Pilih gambar preset Stitch...</option>
                {PRODUCT_IMAGE_PRESETS.map((preset) => (
                  <option key={preset.label} value={preset.url}>
                    {preset.label}
                  </option>
                ))}
              </select>
              <input
                aria-label="URL Gambar Produk"
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-surface-container border border-outline-variant rounded px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="form-product-status" className="font-label text-label-sm text-primary">
            Status Ketersediaan
          </label>
          <select
            id="form-product-status"
            value={isAvailable ? 'true' : 'false'}
            onChange={(e) => setIsAvailable(e.target.value === 'true')}
            className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="true">Tersedia</option>
            <option value="false">Tidak Tersedia</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-5 py-2.5 rounded-full hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-6 py-2.5 rounded-full hover:bg-secondary hover:text-on-secondary disabled:opacity-60 transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              save
            </span>
            <span>{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
