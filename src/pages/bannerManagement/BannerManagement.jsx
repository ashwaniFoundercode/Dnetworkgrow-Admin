// Banner Management page using react-hook-form for Add/Edit Banner modal
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CloudUpload, Link as LinkIcon, Pencil, Plus, Trash2 } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Button from "../../component/reusableComponent/Button";
import Card from "../../component/reusableComponent/card";
import Table from "../../component/reusableComponent/table";
import Toggle from "../../component/reusableComponent/toggle";
import Pagination from "../../component/reusableComponent/Pagination";
import Modal from "../../component/reusableComponent/Modal";
import Input from "../../component/reusableComponent/input";
import { buildRules } from "../../Validator/formValidator";
import { INITIAL_BANNERS } from "../../data/bannerManagement/bannerManagementData";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";

export default function BannerManagement() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [formPreview, setFormPreview] = useState("");

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { title: "", redirectLink: "", displayOrder: "6", active: true },
  });

  function openAddModal() {
    setEditingBanner(null);
    setFormPreview("");
    reset({
      title: "",
      redirectLink: "",
      displayOrder: String(banners.length + 1),
      active: true,
    });
    setModalOpen(true);
  }

  function openEditModal(banner) {
    setEditingBanner(banner);
    setFormPreview(banner.imageUrl || "");
    reset({
      title: banner.title,
      redirectLink: banner.redirectLink === "—" ? "" : banner.redirectLink,
      displayOrder: String(banner.displayOrder),
      active: banner.active,
    });
    setModalOpen(true);
  }

  function onSaveBanner(data) {
    if (editingBanner) {
      setBanners((prev) =>
        prev.map((b) =>
          b.id === editingBanner.id
            ? {
                ...b,
                title: data.title.trim(),
                redirectLink: data.redirectLink.trim() || "—",
                displayOrder: Number(data.displayOrder) || b.displayOrder,
                active: data.active,
                imageUrl: formPreview || b.imageUrl,
              }
            : b
        )
      );
    } else {
      setBanners((prev) => [
        ...prev,
        {
          id: `ban-${Date.now()}`,
          title: data.title.trim(),
          subtitle: "Promotional Banner",
          gradient: "from-[#00237a] via-[#0047e1] to-[#1d4ed8]",
          redirectLink: data.redirectLink.trim() || "—",
          displayOrder: Number(data.displayOrder) || banners.length + 1,
          createdDate: "29 Dec 2026",
          active: data.active,
          imageUrl: formPreview,
        },
      ]);
      showSuccessToast("Banner added successfully");
    }
    setModalOpen(false);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFormPreview(URL.createObjectURL(file));
  }

  function handleToggleStatus(id) {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
    showSuccessToast("Banner status updated");
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    setBanners((prev) => prev.filter((b) => b.id !== deleteTarget.id));
    setDeleteTarget(null);
    showSuccessToast("Banner deleted successfully");
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    {
      key: "image",
      label: "Banner Image",
      render: (row) =>
        row.imageUrl ? (
          <img
            src={row.imageUrl}
            alt={row.title}
            className="w-[240px] h-[78px] rounded-[8px] object-cover"
          />
        ) : (
          <div
            className={`w-[240px] h-[78px] rounded-[8px] bg-gradient-to-r ${row.gradient} text-white px-4 flex flex-col justify-center`}
          >
            <p className="text-[15px] font-bold leading-tight">{row.title}</p>
            <p className="text-[11px] text-white/80 mt-0.5">{row.subtitle}</p>
          </div>
        ),
    },
    { key: "title", label: "Banner Title", render: (row) => <span className="font-semibold">{row.title}</span> },
    { key: "redirectLink", label: "Redirect Link" },
    { key: "displayOrder", label: "Display Order", align: "center" },
    { key: "createdDate", label: "Created Date" },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => (
        <Toggle checked={row.active} onChange={() => handleToggleStatus(row.id)} />
      ),
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <Button variant="iconEdit" icon={<Pencil size={15} />} onClick={() => openEditModal(row)} />
          <Button variant="iconDelete" icon={<Trash2 size={15} />} onClick={() => setDeleteTarget(row)} />
        </div>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader
        title="Banner Management"
        rightContent={
          <Button icon={<Plus size={16} />} onClick={openAddModal}>
            Add Banner
          </Button>
        }
      />

      <Card title="Banner List">
        <Table columns={columns} rows={banners} />
        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          showingText={`Showing 1–${banners.length} of ${banners.length} banners`}
        />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingBanner ? "Edit Banner" : "Add Banner"}
        width={500}
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSaveBanner)}>Save Banner</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSaveBanner)} className="space-y-4">
          <div>
            <label className="block text-[13px] font-semibold text-heading mb-1.5">
              Banner Image <span className="text-danger">*</span>
            </label>
            <label className="border-2 border-dashed border-primary/40 rounded-xl bg-page/50 p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-page/80 transition-colors">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
              {formPreview ? (
                <img src={formPreview} alt="Preview" className="h-28 w-full object-cover rounded-lg" />
              ) : (
                <>
                  <CloudUpload size={34} className="text-primary mb-2" />
                  <p className="text-[13px] font-semibold text-heading">
                    Drag &amp; drop an image or <span className="text-primary underline">Browse File</span>
                  </p>
                  <p className="text-[11.5px] text-muted mt-1">JPG, PNG or WebP</p>
                  <p className="text-[11.5px] text-muted">Recommended size: 1200 × 450 px</p>
                </>
              )}
            </label>
          </div>

          <Controller
            name="title"
            control={control}
            rules={buildRules({ label: "Banner Title", required: true })}
            render={({ field }) => (
              <Input
                label="Banner Title"
                required
                value={field.value}
                onChange={field.onChange}
                placeholder="Enter banner title"
                error={errors.title?.message}
              />
            )}
          />

          <Controller
            name="redirectLink"
            control={control}
            render={({ field }) => (
              <Input
                label="Redirect Link (Optional)"
                icon={<LinkIcon size={15} />}
                value={field.value}
                onChange={field.onChange}
                placeholder="Enter URL or app path"
              />
            )}
          />

          <div className="grid grid-cols-2 gap-4 items-end">
            <Controller
              name="displayOrder"
              control={control}
              rules={buildRules({ label: "Display Order", required: true })}
              render={({ field }) => (
                <Input
                  label="Display Order"
                  required
                  type="number"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.displayOrder?.message}
                />
              )}
            />
            <div className="pb-1.5">
              <p className="text-[13px] font-semibold text-heading mb-2">Status</p>
              <Controller
                name="active"
                control={control}
                render={({ field }) => (
                  <Toggle
                    checked={field.value}
                    onChange={field.onChange}
                    label={field.value ? "Active" : "Inactive"}
                  />
                )}
              />
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Banner"
        width={420}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="dangerOutline" onClick={handleConfirmDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-[13px] text-muted">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-heading">{deleteTarget?.title}</span>?
        </p>
      </Modal>
    </PageTransition>
  );
}
