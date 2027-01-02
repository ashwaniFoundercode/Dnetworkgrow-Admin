// Banner Management page using react-hook-form for Add/Edit Banner modal
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CloudUpload, Link as LinkIcon, Pencil, Plus, Trash2 } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader/index";
import Button from "../../component/reusableComponent/Button/index";
import Card from "../../component/reusableComponent/card";
import Table from "../../component/reusableComponent/table";
import Toggle from "../../component/reusableComponent/toggle";
import Pagination from "../../component/reusableComponent/Pagination/Pagination";
import Modal from "../../component/reusableComponent/Modal/index";
import Input from "../../component/reusableComponent/input";
import { buildRules } from "../../Validator/formValidator";
import {
  BANNER_TYPE_OPTIONS,
  INITIAL_BANNERS,
} from "../../data/bannerManagement/bannerManagementData";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import Select from "../../component/reusableComponent/select";
import { addBanner } from "../../Queries/bannerManagement/addBanner";
import { getBanners } from "../../Queries/bannerManagement/getBanner";
import { deleteBanner } from "../../Queries/bannerManagement/deleteBanner";
import { editBanner } from "../../Queries/bannerManagement/editBanner";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";

export default function BannerManagement() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [formPreview, setFormPreview] = useState("");
  const [formFile, setFormFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadBanners() {
      setLoading(true);
      try {
        const res = await getBanners({ page: currentPage, limit });
        if (!active) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        setBanners(
          list.map((b) => ({
            id: b.id,
            title: b.title || "",
            type: b.type || "",
            redirectLink: b.redirect_link || "",
            displayOrder: b.display_order ?? "",
            active: Boolean(b.is_active),
            imageUrl: b.imageUrl || "",
          }))
        );
        const apiTotalPages = Math.max(1, Number(res?.pagination?.totalPages) || 1);
        setTotalPages(apiTotalPages);
        if (currentPage > apiTotalPages) setCurrentPage(apiTotalPages);
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load banners");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadBanners();
    return () => {
      active = false;
    };
  }, [currentPage, limit]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      type: "slider",
      redirectLink: "",
      displayOrder: "1",
      active: true,
    },
  });

  function openAddModal() {
    setEditingBanner(null);
    setFormPreview("");
    setFormFile(null);
    reset({
      title: "",
      type: "slider",
      redirectLink: "",
      displayOrder: String(banners.length + 1),
      active: true,
    });
    setModalOpen(true);
  }

  function openEditModal(banner) {
    setEditingBanner(banner);
    setFormPreview(banner.imageUrl || "");
    setFormFile(null);
    reset({
      title: banner.title,
      type: banner.type || "slider",
      redirectLink: banner.redirectLink === "—" ? "" : banner.redirectLink,
      displayOrder: String(banner.displayOrder),
      active: banner.active,
    });
    setModalOpen(true);
  }

  async function onSaveBanner(data) {
    if (editingBanner) {
      setSaving(true);
      try {
        const formData = new FormData();
        formData.append("title", data.title.trim());
        formData.append("type", data.type || "slider");
        formData.append("isActive", String(Boolean(data.active)));
        if (data.redirectLink?.trim()) {
          formData.append("redirectLink", data.redirectLink.trim());
        }
        formData.append("displayOrder", String(Number(data.displayOrder) || 1));
        if (formFile) {
          formData.append("file", formFile);
        }

        await editBanner(editingBanner.id, formData);
        setBanners((prev) =>
          prev.map((b) =>
            b.id === editingBanner.id
              ? {
                ...b,
                title: data.title.trim(),
                type: data.type,
                redirectLink: data.redirectLink.trim() || "—",
                displayOrder: Number(data.displayOrder) || b.displayOrder,
                active: data.active,
                imageUrl: formPreview || b.imageUrl,
              }
              : b
          )
        );
        setModalOpen(false);
        showSuccessToast("Banner updated successfully");
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || err.message || "Failed to update banner"
        );
      } finally {
        setSaving(false);
      }
      return;
    }

    if (!formFile) {
      showErrorToast("Please select a banner image");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title.trim());
      formData.append("type", data.type || "slider");
      formData.append("isActive", String(Boolean(data.active)));
      if (data.redirectLink?.trim()) {
        formData.append("redirectLink", data.redirectLink.trim());
      }
      formData.append("displayOrder", String(Number(data.displayOrder) || 1));
      formData.append("file", formFile);

      const res = await addBanner(formData);
      setBanners((prev) => [
        {
          id: res?.id || `ban-${Date.now()}`,
          title: data.title.trim(),
          type: data.type || "slider",
          subtitle: "Promotional Banner",
          gradient: "from-[#00237a] via-[#0047e1] to-[#1d4ed8]",
          redirectLink: data.redirectLink.trim() || "—",
          displayOrder: Number(data.displayOrder) || banners.length + 1,
          createdDate: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          active: data.active,
          imageUrl: formPreview,
        },
        ...prev,
      ]);
      setModalOpen(false);
      showSuccessToast("Banner added successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to add banner"
      );
    } finally {
      setSaving(false);
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFormFile(file);
    setFormPreview(URL.createObjectURL(file));
  }

  async function handleToggleStatus(id) {
    const target = banners.find((b) => b.id === id);
    if (!target) return;

    const nextActive = !target.active;
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: nextActive } : b))
    );

    try {
      const formData = new FormData();
      formData.append("title", target.title || "");
      formData.append("type", target.type || "slider");
      formData.append("isActive", String(nextActive));
      if (target.redirectLink && target.redirectLink !== "—") {
        formData.append("redirectLink", target.redirectLink);
      }
      formData.append("displayOrder", String(target.displayOrder || 1));

      await editBanner(target.id, formData);
      showSuccessToast("Banner status updated");
    } catch (err) {
      setBanners((prev) =>
        prev.map((b) => (b.id === id ? { ...b, active: target.active } : b))
      );
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to update banner status"
      );
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget?.id) return;
    setDeleting(true);
    try {
      await deleteBanner(deleteTarget.id);
      setBanners((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setDeleteTarget(null);
      showSuccessToast("Banner deleted successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to delete banner"
      );
    } finally {
      setDeleting(false);
    }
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
    { key: "type", label: "Type" },
    {
      key: "redirectLink",
      label: "Redirect Link",
      render: (row) =>
        row?.redirectLink && row.redirectLink !== "—" ? (
          <a
            href={row.redirectLink}
            target="_blank"
            rel="noreferrer"
            className="text-heading hover:text-primary hover:underline transition-colors"
          >
            {row.redirectLink}
          </a>
        ) : (
          <span className="text-muted">—</span>
        ),
    },
    { key: "displayOrder", label: "Display Order", align: "center" },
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
      <LoadingSpinner
        show={saving || deleting}
        fullScreen
        size="lg"
        text={deleting ? "Deleting Banner..." : "Saving Banner..."}
      />
      <PageHeader
        title="Banner Management"
        rightContent={
          <Button icon={<Plus size={16} />} onClick={openAddModal}>
            Add Banner
          </Button>
        }
      />

      <Card title="Banner List">
        {loading ? (
          <div className="min-h-[45vh] flex items-center justify-center">
            <LoadingSpinner show={true} size="lg" text="Loading Banners..." />
          </div>
        ) : (
          <Table columns={columns} rows={banners} />
        )}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
          rowsPerPage={limit}
          onRowsPerPageChange={(val) => {
            setLimit(val);
            setCurrentPage(1);
          }}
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
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                label="Banner Type"
                value={field.value}
                onChange={field.onChange}
                options={BANNER_TYPE_OPTIONS}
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
