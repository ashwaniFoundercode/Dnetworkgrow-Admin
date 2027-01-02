// Document Management page with multiple YouTube links via react-hook-form
import { useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { motion } from "motion/react";
import { CheckCircle2, Eye, FileText, Plus, Trash2, Video, XCircle } from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import { statGridVariants } from "../../component/reusableComponent/pageTransition/motionVariants";
import PageHeader from "../../component/reusableComponent/pageHeader";
import StatCard from "../../component/reusableComponent/statCard";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/filterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Table from "../../component/reusableComponent/table";
import Badge from "../../component/reusableComponent/badge";
import Button from "../../component/reusableComponent/button";
import Pagination from "../../component/reusableComponent/pagination";
import Modal from "../../component/reusableComponent/modal";
import Input from "../../component/reusableComponent/input";
import Textarea from "../../component/reusableComponent/textarea";
import { buildRules } from "../../Validator/formValidator";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import { formatNumber } from "../../component/reusableComponent/format";
import {
  DOCUMENTS_LIST,
  DOCUMENT_STATS,
  DOC_STATUS_OPTIONS,
} from "../../data/documentManagement/documentManagementData";

const ICON_MAP = { FileText, CheckCircle2, Video, XCircle };

export default function DocumentManagement() {
  const [documents, setDocuments] = useState(DOCUMENTS_LIST);
  const [addOpen, setAddOpen] = useState(false);
  const [viewTarget, setViewTarget] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      links: [{ type: "YouTube", name: "", url: "", description: "", order: "1" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "links",
  });

  const filtered = documents.filter((row) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (row?.name || "").toLowerCase().includes(q) ||
      (row?.url || "").toLowerCase().includes(q);
    const matchesStatus = !status || row?.status === status;
    return matchesSearch && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setStatus("");
    setCurrentPage(1);
  }

  function onSaveDocuments(data) {
    const newDocs = data.links.map((item, idx) => ({
      id: `doc-${Date.now()}-${idx}`,
      type: "YouTube",
      name: item.name.trim(),
      url: item.url.trim(),
      description: item.description?.trim() || "",
      order: Number(item.order) || 1,
      status: "Active",
    }));
    setDocuments((prev) => [...newDocs, ...prev]);
    reset({ links: [{ type: "YouTube", name: "", url: "", description: "", order: "1" }] });
    setAddOpen(false);
    showSuccessToast(
      newDocs.length > 1 ? "YouTube links added successfully" : "YouTube link added successfully"
    );
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "type", label: "Type", render: (row) => <span className="font-semibold">{row?.type || "YouTube"}</span> },
    { key: "name", label: "Name", render: (row) => <span className="font-semibold">{row?.name || ""}</span> },
    {
      key: "url",
      label: "YouTube URL",
      render: (row) => (
        <a
          href={row?.url}
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline max-w-[200px] truncate block"
        >
          {row?.url || ""}
        </a>
      ),
    },
    { key: "order", label: "Order", align: "center", render: (row) => row?.order ?? "" },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (row) => <Badge status={row?.status || "Active"} />,
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <Button size="sm" icon={<Eye size={13} />} onClick={() => setViewTarget(row)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <PageHeader
        title="Document Management"
        rightContent={
          <Button
            icon={<Plus size={16} />}
            onClick={() => {
              reset({ links: [{ type: "YouTube", name: "", url: "", description: "", order: "1" }] });
              setAddOpen(true);
            }}
          >
            Add YouTube Link
          </Button>
        }
      />

      <motion.div
        variants={statGridVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {DOCUMENT_STATS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || FileText;
          return (
            <StatCard
              key={item.id}
              icon={<IconComponent size={34} strokeWidth={1.7} />}
              label={item.label}
              value={formatNumber(item.value)}
              tone={item.tone}
            />
          );
        })}
      </motion.div>

      <Card title="YouTube Document List">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or URL"
            className="w-full sm:w-[240px]"
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={DOC_STATUS_OPTIONS}
            placeholder="Status"
            className="w-full sm:w-[150px]"
          />
        </FilterBar>

        <Table columns={columns} rows={filtered} />

        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={setRowsPerPage}
        />
      </Card>

      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add YouTube Links"
        width={560}
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSaveDocuments)}>Save Links</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSaveDocuments)} className="space-y-4">
          {fields.map((fieldItem, index) => (
            <div
              key={fieldItem.id}
              className="rounded-xl border border-line bg-page/30 p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-bold text-heading">
                  YouTube Link #{index + 1}
                </span>
                {fields.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-danger hover:opacity-80 cursor-pointer p-1"
                    aria-label="Remove link"
                  >
                    <Trash2 size={15} />
                  </button>
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Controller
                  name={`links.${index}.name`}
                  control={control}
                  rules={buildRules({ label: "Name", required: true })}
                  render={({ field }) => (
                    <Input
                      label="Name"
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter video title"
                      error={errors.links?.[index]?.name?.message}
                    />
                  )}
                />
                <Controller
                  name={`links.${index}.order`}
                  control={control}
                  rules={buildRules({ label: "Order", required: true })}
                  render={({ field }) => (
                    <Input
                      label="Order"
                      type="number"
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="1"
                      error={errors.links?.[index]?.order?.message}
                    />
                  )}
                />
              </div>

              <Controller
                name={`links.${index}.url`}
                control={control}
                rules={buildRules({
                  label: "YouTube URL",
                  required: true,
                  pattern: {
                    value: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/i,
                    message: "Please enter a valid YouTube URL",
                  },
                })}
                render={({ field }) => (
                  <Input
                    label="YouTube URL"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    error={errors.links?.[index]?.url?.message}
                  />
                )}
              />

              <Controller
                name={`links.${index}.description`}
                control={control}
                render={({ field }) => (
                  <Textarea
                    label="Description (Optional)"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Enter optional description"
                    rows={2}
                  />
                )}
              />
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            icon={<Plus size={15} />}
            onClick={() =>
              append({
                type: "YouTube",
                name: "",
                url: "",
                description: "",
                order: String(fields.length + 1),
              })
            }
          >
            Add Another YouTube Link
          </Button>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(viewTarget)}
        onClose={() => setViewTarget(null)}
        title="YouTube Document Details"
        width={460}
        footer={
          <Button variant="outline" onClick={() => setViewTarget(null)}>
            Close
          </Button>
        }
      >
        {viewTarget ? (
          <div className="space-y-3 text-[13.5px]">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[11px] text-muted">Type</p>
                <p className="font-semibold text-heading">{viewTarget.type}</p>
              </div>
              <div>
                <p className="text-[11px] text-muted">Order</p>
                <p className="font-semibold text-heading">{viewTarget.order}</p>
              </div>
            </div>
            <div>
              <p className="text-[11px] text-muted">Name</p>
              <p className="font-semibold text-heading">{viewTarget.name}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">YouTube URL</p>
              <a
                href={viewTarget.url}
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline break-all"
              >
                {viewTarget.url}
              </a>
            </div>
            <div>
              <p className="text-[11px] text-muted">Description</p>
              <p className="text-heading">{viewTarget.description || "—"}</p>
            </div>
          </div>
        ) : null}
      </Modal>
    </PageTransition>
  );
}
