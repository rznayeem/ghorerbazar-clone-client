"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bold,
  Columns2,
  Edit,
  Eye,
  FileText,
  Globe,
  Heading2,
  HelpCircle,
  LayoutTemplate,
  Link2,
  List,
  Plus,
  Quote,
  Sparkles,
  Trash2,
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  Field,
  PageHeader,
  SegmentedControl,
  inputClass,
  useConfirm,
} from "@/components/admin/ui";

interface CmsPageRow {
  id: number;
  title: string;
  slug: string;
  groupName: string;
  content: string;
  metaDesc?: string | null;
  isActive: boolean;
}

interface FaqRow {
  id: number;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  isActive: boolean;
}

export default function AdminCmsPage() {
  const { showToast, refreshBootstrap } = useStore();
  const confirm = useConfirm();

  const [tab, setTab] = useState<"pages" | "faqs">("pages");
  const [viewMode, setViewMode] = useState<"split" | "edit" | "preview">("split");
  const [pages, setPages] = useState<CmsPageRow[]>([]);
  const [faqs, setFaqs] = useState<FaqRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingPage, setEditingPage] = useState<CmsPageRow | null>(null);
  const [pageForm, setPageForm] = useState({
    title: "",
    slug: "",
    groupName: "Information",
    metaDesc: "",
    content: "",
  });

  const [faqDrawer, setFaqDrawer] = useState(false);
  const [faqForm, setFaqForm] = useState({ question: "", answer: "", category: "Delivery", sortOrder: "0" });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, fRes] = await Promise.all([
        apiRequest<{ success: boolean; pages: CmsPageRow[] }>("/api/admin/cms/pages"),
        apiRequest<{ success: boolean; faqs: FaqRow[] }>("/api/admin/cms/faqs"),
      ]);
      setPages(pRes.pages || []);
      setFaqs(fRes.faqs || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll().catch(() => {});
  }, [loadAll]);

  const insertSnippet = (snippet: string) => {
    setPageForm((f) => ({ ...f, content: `${f.content}${f.content.endsWith("\n") || !f.content ? "" : "\n"}${snippet}` }));
  };

  const savePage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPage) {
        await apiRequest(`/api/admin/cms/pages/${editingPage.id}`, { method: "PUT", body: JSON.stringify(pageForm) });
        showToast("CMS page published live!", "success");
      } else {
        await apiRequest("/api/admin/cms/pages", { method: "POST", body: JSON.stringify(pageForm) });
        showToast("CMS page created!", "success");
      }
      setEditingPage(null);
      setPageForm({ title: "", slug: "", groupName: "Information", metaDesc: "", content: "" });
      await loadAll();
      refreshBootstrap();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  const addFaq = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await apiRequest("/api/admin/cms/faqs", {
        method: "POST",
        body: JSON.stringify({ ...faqForm, sortOrder: Number(faqForm.sortOrder) || 0 }),
      });
      setFaqDrawer(false);
      setFaqForm({ question: "", answer: "", category: "Delivery", sortOrder: "0" });
      showToast("FAQ published!", "success");
      loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed", "error");
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="CMS Policy Studio & FAQ Knowledge Base"
        description="Split rich HTML editor with live Google SERP SEO snippet preview across all 18 policy pages and customer FAQs."
        icon={FileText}
        actions={
          <>
            <Link href="/admin/page-builder">
              <Button variant="dark" icon={LayoutTemplate}>
                Open Visual Page Builder
              </Button>
            </Link>
            <SegmentedControl
              value={tab}
              onChange={setTab}
              options={[
                { value: "pages", label: "CMS Pages", icon: FileText, count: pages.length },
                { value: "faqs", label: "FAQ Center", icon: HelpCircle, count: faqs.length },
              ]}
            />
            {tab === "pages" ? (
              <SegmentedControl
                size="sm"
                value={viewMode}
                onChange={setViewMode}
                options={[
                  { value: "edit", label: "Editor", icon: Edit },
                  { value: "split", label: "Split Live", icon: Columns2 },
                  { value: "preview", label: "Preview", icon: Eye },
                ]}
              />
            ) : (
              <Button variant="primary" icon={Plus} onClick={() => setFaqDrawer(true)}>
                Add FAQ
              </Button>
            )}
          </>
        }
      />

      {tab === "pages" ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-3 bg-white border border-gray-200 rounded-2xl divide-y max-h-[700px] overflow-y-auto shadow-xs">
            <div className="p-3.5 flex items-center justify-between bg-gray-50">
              <span className="font-extrabold text-xs text-[#1e1e1e]">Storefront Documents</span>
              <button
                type="button"
                onClick={() => {
                  setEditingPage(null);
                  setPageForm({ title: "", slug: "", groupName: "Information", metaDesc: "", content: "" });
                }}
                className="text-[11px] font-extrabold text-[#ff9149] hover:underline"
              >
                + New Page
              </button>
            </div>
            {pages.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  setEditingPage(p);
                  setPageForm({
                    title: p.title,
                    slug: p.slug,
                    groupName: p.groupName,
                    metaDesc: p.metaDesc || "",
                    content: p.content,
                  });
                }}
                className={`p-3.5 flex items-center justify-between gap-2 text-xs cursor-pointer transition ${
                  editingPage?.id === p.id ? "bg-[#FFF4EB] border-l-4 border-[#ff9149]" : "hover:bg-gray-50"
                }`}
              >
                <div className="min-w-0">
                  <Badge tone="orange">{p.groupName}</Badge>
                  <div className="font-bold text-[#1e1e1e] truncate mt-1">{p.title}</div>
                  <div className="text-[10px] font-mono text-gray-400 truncate">/page/{p.slug}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (!(await confirm({ title: `Delete CMS page "${p.title}"?`, tone: "danger" }))) return;
                    await apiRequest(`/api/admin/cms/pages/${p.id}`, { method: "DELETE" });
                    loadAll();
                  }}
                />
              </div>
            ))}
          </div>

          <form onSubmit={savePage} className="xl:col-span-9 bg-white border border-gray-200 rounded-2xl p-5 space-y-4 text-xs shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Field label="Page Title *">
                <input
                  required
                  value={pageForm.title}
                  onChange={(e) =>
                    setPageForm((f) => ({
                      ...f,
                      title: e.target.value,
                      slug: editingPage ? f.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                    }))
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="URL Slug *">
                <input
                  required
                  value={pageForm.slug}
                  onChange={(e) => setPageForm((f) => ({ ...f, slug: e.target.value }))}
                  className={`${inputClass} font-mono`}
                />
              </Field>
              <Field label="Footer Group">
                <select
                  value={pageForm.groupName}
                  onChange={(e) => setPageForm((f) => ({ ...f, groupName: e.target.value }))}
                  className={inputClass}
                >
                  <option value="Information">Information</option>
                  <option value="Support">Support</option>
                  <option value="Consumer Policy">Consumer Policy</option>
                </select>
              </Field>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FDF6EE] border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#1e1e1e] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#ff9149]" /> Live Google SERP SEO Preview
                </span>
                <span className="text-[10px] text-gray-500">{pageForm.metaDesc.length}/160 chars</span>
              </div>
              <input
                maxLength={160}
                value={pageForm.metaDesc}
                onChange={(e) => setPageForm((f) => ({ ...f, metaDesc: e.target.value }))}
                placeholder="Meta Description for Google search snippet..."
                className={inputClass}
              />
              <div className="p-3 rounded-lg bg-white border">
                <div className="text-[11px] text-emerald-700 font-mono">
                  https://adiswad.com/page/{pageForm.slug || "your-page-slug"}
                </div>
                <div className="text-sm font-bold text-blue-700 mt-0.5">
                  {pageForm.title || "Page Title"} | Adi Swad Bangladesh
                </div>
                <div className="text-[11px] text-gray-600 mt-0.5 line-clamp-2">
                  {pageForm.metaDesc || "Pure & authentic organic food items delivered nationwide from Adi Swad (আদি স্বাদ)."}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-gray-50 border">
              {[
                { label: "H2 Heading", icon: Heading2, snippet: "<h2>Section Heading</h2>" },
                { label: "Bold", icon: Bold, snippet: "<strong>Key Highlight</strong>" },
                { label: "Bullets", icon: List, snippet: "<ul>\n  <li>100% lab-tested organic purity</li>\n  <li>Nationwide Cash on Delivery</li>\n</ul>" },
                { label: "Callout", icon: Quote, snippet: '<div style="padding:12px;border-left:4px solid #ff9149;background:#FFF4EB;border-radius:8px;"><strong>Purity Promise:</strong> 7-day instant exchange if seal intact.</div>' },
                { label: "CTA Link", icon: Link2, snippet: '<a href="/shop" style="color:#ff9149;font-weight:bold;">Browse Pure Groceries →</a>' },
              ].map((btn) => (
                <Button key={btn.label} variant="secondary" size="sm" icon={btn.icon} onClick={() => insertSnippet(btn.snippet)}>
                  {btn.label}
                </Button>
              ))}
            </div>

            <div className={`grid gap-4 ${viewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
              {viewMode !== "preview" && (
                <textarea
                  rows={14}
                  required
                  value={pageForm.content}
                  onChange={(e) => setPageForm((f) => ({ ...f, content: e.target.value }))}
                  className={`${inputClass} font-mono leading-relaxed`}
                />
              )}
              {viewMode !== "edit" && (
                <div className="border rounded-xl p-5 bg-[#FDF6EE] min-h-[300px] overflow-y-auto">
                  <div className="text-[10px] font-bold uppercase text-gray-400 mb-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#ff9149]" /> Live Storefront Preview
                  </div>
                  <h1 className="text-xl font-extrabold text-[#1e1e1e] mb-3">{pageForm.title || "Untitled Document"}</h1>
                  <div
                    className="prose prose-sm max-w-none text-gray-700 space-y-2"
                    dangerouslySetInnerHTML={{ __html: pageForm.content || "<p>Start typing to preview...</p>" }}
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <Button variant="primary" type="submit">
                {editingPage ? "Publish Updated Page" : "Publish New CMS Page"}
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable
          rows={faqs}
          rowKey={(f) => f.id}
          loading={loading}
          selectable={false}
          searchFn={(f, q) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)}
          columns={[
            { key: "cat", header: "Category", sortValue: (f) => f.category, cell: (f) => <Badge tone="orange">{f.category}</Badge> },
            { key: "q", header: "Question", sortValue: (f) => f.question, cell: (f) => <span className="font-bold text-[#1e1e1e]">{f.question}</span> },
            { key: "a", header: "Answer", cell: (f) => <p className="text-gray-600 max-w-xl">{f.answer}</p> },
            {
              key: "del",
              header: "",
              align: "right",
              cell: (f) => (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Trash2}
                  onClick={async () => {
                    if (!(await confirm({ title: "Delete FAQ entry?", tone: "danger" }))) return;
                    await apiRequest(`/api/admin/cms/faqs/${f.id}`, { method: "DELETE" });
                    loadAll();
                  }}
                />
              ),
            },
          ]}
        />
      )}

      <Drawer
        open={faqDrawer}
        onClose={() => setFaqDrawer(false)}
        title="Add FAQ Knowledge Base Entry"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setFaqDrawer(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => addFaq()}>
              Publish FAQ
            </Button>
          </div>
        }
      >
        <form onSubmit={addFaq} className="space-y-3.5 text-xs">
          <Field label="Topic Category *">
            <input required value={faqForm.category} onChange={(e) => setFaqForm((f) => ({ ...f, category: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Customer Question *">
            <input required value={faqForm.question} onChange={(e) => setFaqForm((f) => ({ ...f, question: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Detailed Answer *">
            <textarea required rows={4} value={faqForm.answer} onChange={(e) => setFaqForm((f) => ({ ...f, answer: e.target.value }))} className={inputClass} />
          </Field>
        </form>
      </Drawer>
    </div>
  );
}
