// Home Message Management page with GET/POST /admin/home-popups, react-hook-form & loader
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CloudUpload, Pencil, Plus, Trash2 } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Calender from "../../component/reusableComponent/calender/calender";
import Table from "../../component/reusableComponent/table";
import Toggle from "../../component/reusableComponent/toggle";
import Button from "../../component/reusableComponent/Button/index";
import Pagination from "../../component/reusableComponent/Pagination";
import Modal from "../../component/reusableComponent/Modal";
import Input from "../../component/reusableComponent/input";
import Textarea from "../../component/reusableComponent/textarea";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { buildRules } from "../../Validator/formValidator";
import { showErrorToast, showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import { getHomeMessages } from "../../Queries/HomeMessageManagement.js/getMessage";
import { addHomeMessage } from "../../Queries/HomeMessageManagement.js/addMessage";
import { editHomeMessage } from "../../Queries/HomeMessageManagement.js/editMessage";
import { deleteHomeMessage } from "../../Queries/HomeMessageManagement.js/deleteMessage";
import {
  HOME_MESSAGES_LIST,
  MESSAGE_STATUS_OPTIONS,
} from "../../data/homeMessageManagement/homeMessageManagementData";

function formatDateDisplay(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function HomeMessageManagement() {
  const [messages, setMessages] = useState(HOME_MESSAGES_LIST);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [viewTarget, setViewTarget] = useState(null);
  const [previewImg, setPreviewImg] = useState("");
  const [formFile, setFormFile] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      status: "Active",
      expiryDate: "",
      text: "",
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  async function fetchMessages(page = currentPage, limit = rowsPerPage) {
    setLoading(true);
    try {
      const params = {
        page,
        limit,
        ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
        ...(status ? { status: status.toLowerCase() } : {}),
      };
      const res = await getHomeMessages(params);
      setMessages(Array.isArray(res?.data) ? res.data : []);
      const apiTotalPages = Math.max(1, Number(res?.pagination?.totalPages) || 1);
      setTotalPages(apiTotalPages);
      if (page > apiTotalPages) setCurrentPage(apiTotalPages);
    } catch (err) {
      showErrorToast(err.response?.data?.message || err.message || "Failed to load home messages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMessages(currentPage, rowsPerPage);
  }, [currentPage, rowsPerPage, debouncedSearch, status]);

  function handleReset() {
    setSearch("");
    setDebouncedSearch("");
    setStatus("");
    setCurrentPage(1);
  }

  async function onSaveMessage(data) {
    if (!editingMessage && !formFile) {
      showErrorToast("Please select a banner image");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title.trim());
      if (data.text?.trim()) {
        formData.append("text", data.text.trim());
      }
      formData.append("isActive", String(data.status === "Active"));
      const expiresAtIso = data.expiryDate.includes("T")
        ? data.expiryDate
        : `${data.expiryDate}T23:59:00+05:30`;
      formData.append("expiresAt", expiresAtIso);
      if (formFile) {
        formData.append("file", formFile);
      }

      const res = editingMessage
        ? await editHomeMessage(editingMessage.id, formData)
        : await addHomeMessage(formData);
      showSuccessToast(
        res?.message ||
        (editingMessage ? "Home popup updated successfully" : "Home message added successfully")
      );
      reset();
      setPreviewImg("");
      setFormFile(null);
      setEditingMessage(null);
      setAddOpen(false);
      fetchMessages(editingMessage ? currentPage : 1, rowsPerPage);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to save home message"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(row) {
    const nextActive = !row.isActive;
    setMessages((prev) =>
      prev.map((m) => (m.id === row.id ? { ...m, isActive: nextActive } : m))
    );
    try {
      const formData = new FormData();
      formData.append("title", row.title || "");
      if (row.text) formData.append("text", row.text);
      formData.append("isActive", String(nextActive));
      if (row.expiresAt) formData.append("expiresAt", row.expiresAt);
      const res = await editHomeMessage(row.id, formData);
      showSuccessToast(res?.message || "Home popup updated successfully");
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) => (m.id === row.id ? { ...m, isActive: row.isActive } : m))
      );
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to update status"
      );
    }
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    {
      key: "image",
      label: "Image",
      render: (row) =>
        row?.imageUrl ? (
          <img
            src={row.imageUrl}
            alt={row.title || ""}
            className="h-9 w-14 rounded-md object-cover border border-line"
          />
        ) : (
          <span className="text-muted text-[12px]">—</span>
        ),
    },
    { key: "title", label: "Title", render: (row) => <span className="font-semibold">{row?.title || ""}</span> },
    { key: "expiresAt", label: "Expiry Date", render: (row) => formatDateDisplay(row?.expiresAt) },
    { key: "createdAt", label: "Created Date", render: (row) => formatDateDisplay(row?.createdAt) },
    {
      key: "text",
      label: "Text",
      render: (row) => (
        <span className="max-w-[220px] truncate block text-muted">{row?.text || ""}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => (
        <Toggle
          checked={Boolean(row?.isActive)}
          onChange={() => handleToggleStatus(row)}
        />
      ),
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="iconEdit"
            icon={<Pencil size={15} />}
            onClick={() => {
              setEditingMessage(row);
              reset({
                title: row?.title || "",
                status: row?.isActive ? "Active" : "Inactive",
                expiryDate: row?.expiresAt ? String(row.expiresAt).slice(0, 10) : "",
                text: row?.text || "",
              });
              setPreviewImg(row?.imageUrl || "");
              setFormFile(null);
              setAddOpen(true);
            }}
          />
          <Button
            variant="iconDelete"
            icon={<Trash2 size={15} />}
            onClick={() => setViewTarget(row)}
          />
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
        text={deleting ? "Deleting Message..." : "Saving Message..."}
      />
      <PageHeader
        title="Home Message Management"
        rightContent={
          <Button
            icon={<Plus size={16} />}
            onClick={() => {
              setEditingMessage(null);
              reset({ title: "", status: "Active", expiryDate: "", text: "" });
              setPreviewImg("");
              setFormFile(null);
              setAddOpen(true);
            }}
          >
            Add Message
          </Button>
        }
      />

      <Card title="Home Message List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or text"
            className="w-full sm:w-[240px]"
          />
          <Select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setCurrentPage(1);
            }}
            options={MESSAGE_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[150px]"
          />
        </FilterBar>

        {loading ? (
          <div className="min-h-[45vh] flex items-center justify-center">
            <LoadingSpinner show={true} size="lg" text="Loading Messages..." />
          </div>
        ) : (
          <Table columns={columns} rows={messages} />
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(val) => {
            setRowsPerPage(val);
            setCurrentPage(1);
          }}
        />
      </Card>

      <Modal
        isOpen={addOpen}
        onClose={() => {
          setAddOpen(false);
          setEditingMessage(null);
        }}
        title={editingMessage ? "Edit Home Message" : "Add Home Message"}
        width={480}
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSaveMessage)} disabled={saving}>
              {saving ? "Saving..." : "Save Message"}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSaveMessage)} className="space-y-3.5">
          <div>
            <label className="block text-[13px] font-semibold text-heading mb-1.5">
              Image <span className="text-danger">*</span>
            </label>
            <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-page/30 p-5 text-center cursor-pointer hover:border-primary/60 transition-colors overflow-hidden">
              {previewImg ? (
                <img src={previewImg} alt="Preview" className="h-32 w-full rounded-lg object-cover" />
              ) : (
                <>
                  <CloudUpload size={34} className="text-primary mb-2" />
                  <p className="text-[13px] font-semibold text-heading">
                    Drag &amp; drop an image or <span className="text-primary underline">Browse File</span>
                  </p>
                  <p className="text-[11.5px] text-muted mt-1">JPG, PNG or WebP</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setFormFile(file);
                    setPreviewImg(URL.createObjectURL(file));
                  }
                }}
              />
            </label>
          </div>

          <Controller
            name="title"
            control={control}
            rules={buildRules({ label: "Title", required: true })}
            render={({ field }) => (
              <Input
                label="Title"
                required
                value={field.value}
                onChange={field.onChange}
                placeholder="Enter message title"
                error={errors.title?.message}
              />
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <div className="pb-1.5">
                  <p className="text-[13px] font-semibold text-heading mb-2">Status</p>
                  <Toggle
                    checked={field.value === "Active"}
                    onChange={(val) => field.onChange(val ? "Active" : "Inactive")}
                    label={field.value === "Active" ? "Active" : "Inactive"}
                  />
                </div>
              )}
            />

            <Controller
              name="expiryDate"
              control={control}
              rules={buildRules({ label: "Expiry Date", required: true })}
              render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-heading">
                    Expiry Date <span className="text-danger">*</span>
                  </label>
                  <Calender
                    mode="single"
                    value={field.value ? new Date(field.value) : null}
                    onChange={(d) =>
                      field.onChange(d ? new Date(d).toISOString().slice(0, 10) : "")
                    }
                    placeholder="Select expiry date"
                    className="w-full"
                  />
                  {errors.expiryDate?.message ? (
                    <p className="text-[12px] text-danger">{errors.expiryDate.message}</p>
                  ) : null}
                </div>
              )}
            />
          </div>

          <Controller
            name="text"
            control={control}
            render={({ field }) => (
              <Textarea
                label="Text (Optional)"
                value={field.value}
                onChange={field.onChange}
                placeholder="Enter optional message text"
                rows={3}
              />
            )}
          />
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(viewTarget)}
        onClose={() => setViewTarget(null)}
        title="Delete Home Message"
        width={420}
        footer={
          <>
            <Button variant="outline" onClick={() => setViewTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              className="!bg-danger hover:!bg-danger/90 !text-white !border-danger"
              disabled={deleting}
              onClick={async () => {
                if (!viewTarget?.id) return;
                setDeleting(true);
                try {
                  const res = await deleteHomeMessage(viewTarget.id);
                  setMessages((prev) => prev.filter((m) => m.id !== viewTarget.id));
                  setViewTarget(null);
                  showSuccessToast(res?.message || "Home message deleted");
                } catch (err) {
                  showErrorToast(
                    err.response?.data?.message || err.message || "Failed to delete home message"
                  );
                } finally {
                  setDeleting(false);
                }
              }}
            >
              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] text-heading">
          Are you sure you want to delete{" "}
          <span className="font-semibold">{viewTarget?.title || "this message"}</span>?
        </p>
      </Modal>
    </PageTransition>
  );
}
