// Page Management with Pages table, View modal, Edit/Add modal with TipTap editor, and Delete modal
import { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import {
  AlignLeft,
  Bold,
  Eye,
  FileText,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Pencil,
  Plus,
  Quote,
  Redo2,
  Save,
  Table as TableIcon,
  Trash2,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";
import PageTransition from "../../component/reusableComponent/pageTransition";
import PageHeader from "../../component/reusableComponent/PageHeader";
import Button from "../../component/reusableComponent/Button";
import Card from "../../component/reusableComponent/card";
import FilterBar from "../../component/reusableComponent/FilterBar";
import SearchBox from "../../component/reusableComponent/searchBox";
import Select from "../../component/reusableComponent/select";
import Table from "../../component/reusableComponent/table";
import Badge from "../../component/reusableComponent/badge";
import Pagination from "../../component/reusableComponent/Pagination";
import Modal from "../../component/reusableComponent/Modal";
import Input from "../../component/reusableComponent/input";
import LoadingSpinner from "../../component/reusableComponent/LoadingSpinner/LoadingSpinner";
import { getPages } from "../../Queries/pageManagement/getPageManagement";
import { updatePage } from "../../Queries/pageManagement/editPageManagement";
import { INITIAL_PAGES, PAGE_STATUS_OPTIONS } from "../../data/pageManagement/pageManagementData";

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeContent(html) {
  if (!html) return "";
  return String(html).replace(/Content jaldi aayega\.?/gi, "Content coming soon.");
}

export default function PageManagement() {
  const [pages, setPages] = useState(INITIAL_PAGES);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewPage, setViewPage] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formStatus, setFormStatus] = useState("Active");

  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
  });

  useEffect(() => {
    let active = true;
    async function loadPages() {
      setLoading(true);
      try {
        const res = await getPages();
        if (!active) return;
        setPages(
          res.map((p) => ({
            id: p.slug,
            slug: p.slug || "",
            title: p.title || "",
            content: normalizeContent(p.content || ""),
            preview: stripHtml(normalizeContent(p.content || "")).slice(0, 75),
            status: (p.isActive ?? p.status) === false ? "Inactive" : "Active",
          }))
        );
      } catch (err) {
        if (active) {
          showErrorToast(err.response?.data?.message || err.message || "Failed to load pages");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadPages();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (editModalOpen && editor) {
      editor.commands.setContent(editingPage?.content || "<p></p>");
    }
  }, [editModalOpen, editingPage, editor]);

  const filtered = pages.filter((p) => {
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || p.title.toLowerCase().includes(q);
    const matchesStatus = !statusFilter || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function handleReset() {
    setSearch("");
    setStatusFilter("");
    setCurrentPage(1);
  }

  function openAddModal() {
    setEditingPage(null);
    setFormTitle("");
    setFormSlug("");
    setFormStatus("Active");
    setEditModalOpen(true);
  }

  function openEditModal(page) {
    setEditingPage(page);
    setFormTitle(page.title);
    setFormSlug(page.slug);
    setFormStatus(page.status);
    setEditModalOpen(true);
  }

  async function handleSavePage() {
    if (!formTitle.trim()) {
      showErrorToast("Please enter a page title");
      return;
    }
    const html = editor ? editor.getHTML() : "";
    const preview = stripHtml(html).slice(0, 75);

    if (editingPage) {
      setSaving(true);
      try {
        const res = await updatePage(editingPage.slug, {
          title: formTitle.trim(),
          content: html,
          status: formStatus === "Active",
        });
        if (Array.isArray(res)) {
          setPages(
            res.map((p) => ({
              id: p.slug,
              slug: p.slug || "",
              title: p.title || "",
              content: normalizeContent(p.content || ""),
              preview: stripHtml(normalizeContent(p.content || "")).slice(0, 75),
              status: p.status === false ? "Inactive" : "Active",
            }))
          );
        } else {
          setPages((prev) =>
            prev.map((p) =>
              p.slug === editingPage.slug
                ? {
                  ...p,
                  title: formTitle.trim(),
                  content: html,
                  preview,
                  status: formStatus,
                }
                : p
            )
          );
        }
        setEditModalOpen(false);
        showSuccessToast("Page updated successfully");
      } catch (err) {
        showErrorToast(err.response?.data?.message || err.message || "Failed to update page");
      } finally {
        setSaving(false);
      }
      return;
    }

    const slugValue =
      formSlug.trim() || formTitle.trim().toLowerCase().replace(/\s+/g, "-");
    setPages((prev) => [
      ...prev,
      {
        id: `page-${Date.now()}`,
        title: formTitle.trim(),
        slug: slugValue,
        status: formStatus,
        content: html,
        preview,
      },
    ]);
    showSuccessToast("Page created successfully");
    setEditModalOpen(false);
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    setPages((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
    showSuccessToast("Page deleted successfully");
  }

  const columns = [
    { key: "sno", label: "S.No.", render: (_, i) => String(i + 1).padStart(2, "0") },
    { key: "title", label: "Page Title", render: (row) => <span className="font-semibold">{row.title}</span> },
    { key: "slug", label: "Page Slug" },
    {
      key: "preview",
      label: "Content Preview",
      render: (row) => (
        <p className="max-w-[330px] whitespace-normal line-clamp-2 text-[12px] text-muted">
          {row.preview}
        </p>
      ),
    },
    { key: "status", label: "Status", align: "center", render: (row) => <Badge status={row.status} /> },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (row) => (
        <div className="flex items-center justify-center gap-1.5">
          <Button variant="iconView" icon={<Eye size={15} />} onClick={() => setViewPage(row)} />
          <Button variant="iconEdit" icon={<Pencil size={15} />} onClick={() => openEditModal(row)} />
          <Button variant="iconDelete" icon={<Trash2 size={15} />} onClick={() => setDeleteTarget(row)} />
        </div>
      ),
    },
  ];

  return (
    <PageTransition className="space-y-3.5">
      <LoadingSpinner show={saving} fullScreen size="lg" text="Saving Page..." />
      <PageHeader
        title="Page Management"
        rightContent={
          <Button icon={<Plus size={16} />} onClick={openAddModal}>
            Add New Page
          </Button>
        }
      />

      <Card title="Pages">
        <FilterBar onReset={handleReset}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by page title"
            className="w-full sm:w-[340px]"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={PAGE_STATUS_OPTIONS}
            placeholder="All Statuses"
            className="w-full sm:w-[220px]"
          />
        </FilterBar>

        {loading ? (
          <div className="min-h-[45vh] flex items-center justify-center">
            <LoadingSpinner show={true} size="lg" text="Loading Pages..." />
          </div>
        ) : (
          <Table columns={columns} rows={filtered} />
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          showingText={`Showing 1–${filtered.length} of ${filtered.length} pages`}
        />
      </Card>

      {/* View Page Content Modal */}
      <Modal
        isOpen={Boolean(viewPage)}
        onClose={() => setViewPage(null)}
        title="View Page Content"
        icon={<FileText size={18} />}
        width={765}
        footer={
          <>
            <Button variant="outline" onClick={() => setViewPage(null)}>
              Close
            </Button>
            <Button
              icon={<Pencil size={14} />}
              onClick={() => {
                const target = viewPage;
                setViewPage(null);
                openEditModal(target);
              }}
            >
              Edit Page
            </Button>
          </>
        }
      >
        {viewPage ? (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 pb-3 border-b border-line">
              <div>
                <p className="text-[11.5px] text-muted">Page Title</p>
                <p className="text-[14px] font-bold text-heading">{viewPage.title}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-muted">Page Slug</p>
                <p className="text-[14px] font-bold text-heading">{viewPage.slug}</p>
              </div>
              <div>
                <p className="text-[11.5px] text-muted">Status</p>
                <Badge status={viewPage.status} className="mt-0.5" />
              </div>
            </div>

            <div
              className="prose prose-sm max-w-none text-[13.5px] text-heading space-y-2.5 [&_h3]:text-[16px] [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: viewPage.content }}
            />
          </div>
        ) : null}
      </Modal>

      {/* Edit / Add Page Modal with TipTap Editor */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title={editingPage ? "Edit Page" : "Add New Page"}
        icon={<Pencil size={18} />}
        width={810}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button icon={<Save size={14} />} onClick={handleSavePage}>
              Save Changes
            </Button>
          </>
        }
      >
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="Page Title"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="Privacy Policy"
            />
            <Input
              label="Page Slug"
              value={formSlug}
              onChange={(e) => setFormSlug(e.target.value)}
              placeholder="privacy-policy"
            />
            <Select
              label="Status"
              value={formStatus}
              onChange={(e) => setFormStatus(e.target.value)}
              options={PAGE_STATUS_OPTIONS}
              placeholder=""
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-heading mb-1.5">
              Page Content
            </label>
            <div className="rounded-lg border border-line overflow-hidden">
              <div className="flex flex-wrap items-center gap-1 bg-page/60 border-b border-line px-2.5 py-1.5 text-heading">
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().undo().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Undo"
                >
                  <Undo2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().redo().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Redo"
                >
                  <Redo2 size={15} />
                </button>
                <span className="h-4 w-px bg-line mx-1" />
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().toggleBold().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Bold"
                >
                  <Bold size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().toggleItalic().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Italic"
                >
                  <Italic size={15} />
                </button>
                <button type="button" className="p-1.5 rounded hover:bg-surface cursor-pointer" aria-label="Underline">
                  <UnderlineIcon size={15} />
                </button>
                <button type="button" className="p-1.5 rounded hover:bg-surface cursor-pointer" aria-label="Link">
                  <LinkIcon size={15} />
                </button>
                <span className="h-4 w-px bg-line mx-1" />
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().toggleBulletList().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Bullet list"
                >
                  <List size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Ordered list"
                >
                  <ListOrdered size={15} />
                </button>
                <button type="button" className="p-1.5 rounded hover:bg-surface cursor-pointer" aria-label="Align">
                  <AlignLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => editor?.chain().focus().toggleBlockquote().run()}
                  className="p-1.5 rounded hover:bg-surface cursor-pointer"
                  aria-label="Quote"
                >
                  <Quote size={15} />
                </button>
                <button type="button" className="p-1.5 rounded hover:bg-surface cursor-pointer" aria-label="Table">
                  <TableIcon size={15} />
                </button>
              </div>
              <EditorContent
                editor={editor}
                className="min-h-[220px] max-h-[280px] overflow-y-auto p-3 text-[13.5px] text-heading [&_.ProseMirror]:outline-none [&_.ProseMirror_h3]:text-[16px] [&_.ProseMirror_h3]:font-bold [&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:pl-5"
              />
            </div>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Page"
        width={420}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="dangerOutline" onClick={handleConfirmDelete}>
              Delete
            </Button>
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
