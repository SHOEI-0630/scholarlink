"use client";

import { useState } from "react";
import { Plus, Pencil, Copy, X } from "lucide-react";
import { scoutTemplates, jobRoles, type ScoutTemplate } from "@/lib/data/scouts";

export default function ScoutTemplatesPage() {
  const [templates, setTemplates] = useState<ScoutTemplate[]>(scoutTemplates);
  const [editing, setEditing] = useState<ScoutTemplate | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setEditing({ id: `t${Date.now()}`, title: "", role: jobRoles[0], body: "", useCount: 0 });
    setIsNew(true);
  };

  const openEdit = (t: ScoutTemplate) => {
    setEditing({ ...t });
    setIsNew(false);
  };

  const save = () => {
    if (!editing || !editing.title.trim()) return;
    setTemplates((prev) =>
      isNew ? [...prev, editing] : prev.map((t) => (t.id === editing.id ? editing : t))
    );
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          よく使うスカウト文面を保存しておくと、送信時にワンタップで挿入できます。<code className="text-xs bg-gray-100 px-1 rounded">{"{name}"}</code> は候補者名に置き換わります。
        </p>
        <button
          onClick={openNew}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          新規テンプレート
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {templates.map((t) => (
          <div key={t.id} className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-gray-900">{t.title}</h3>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium mt-1 inline-block">
                  {t.role}
                </span>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => openEdit(t)}
                  className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mt-3 whitespace-pre-line flex-1 line-clamp-5">
              {t.body}
            </p>
            <div className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">
              使用回数: {t.useCount}回
            </div>
          </div>
        ))}
      </div>

      {/* 編集モーダル */}
      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">{isNew ? "新規テンプレート" : "テンプレートを編集"}</h2>
              <button onClick={() => setEditing(null)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">タイトル</label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="例: エンジニア職 カジュアル面談"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">対象ポジション</label>
                <select
                  value={editing.role}
                  onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {jobRoles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">本文</label>
                <textarea
                  rows={6}
                  value={editing.body}
                  onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                  placeholder={"{name}様\n\n..."}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setEditing(null)} className="text-sm text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50">
                  キャンセル
                </button>
                <button
                  onClick={save}
                  disabled={!editing.title.trim()}
                  className="text-sm bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
