// lib/rules/packLink.ts — "Hỏi cô" from a Xưởng pack (D39). Client-safe.
//
// A Xưởng HTML pack (assigned by the Launcher, source `xuong`) links each question to the tutor:
//   /gia-su/hoi?goi=<slug>&ten=<pack title>&cau=<question id>&de=<question text>&ku=<skill code>&nhiem_vu=<run code>
// Only `goi` is required. A piece that does not fit its rule is dropped (never an error page): the child can
// always type the problem. The same rules run again on the server before anything is stored.

export interface PackRef {
  slug: string;
  title: string | null;
  item: string | null;
  /** The question's text: put in the "đề" box, still editable by the child. */
  statement: string | null;
  /** A KU code (T6.11) when it is a lesson of the child's grade; checked on the server. */
  ku: string | null;
  /** The Launcher's run code (?nhiem_vu=), sent back in tutor.launcher_reports. */
  nhiemVu: string | null;
}

export const PACK_SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;
const ITEM = /^[A-Za-z0-9_.-]{1,80}$/;
const KU = /^(T6|T9|N7|N8|TH)\.[0-9]{1,2}$/;
const NHIEM_VU = /^[A-Za-z0-9_-]{1,120}$/;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() ?? "";
const clean = (s: string, max: number) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);

export function parsePackLink(q: Record<string, string | string[] | undefined>): PackRef | null {
  const slug = one(q.goi).toLowerCase();
  if (!PACK_SLUG.test(slug)) return null;
  const title = clean(one(q.ten), 120);
  const item = one(q.cau);
  const statement = clean(one(q.de), 2000);
  const ku = one(q.ku).toUpperCase();
  const nhiemVu = one(q.nhiem_vu);
  return {
    slug,
    title: title || null,
    item: ITEM.test(item) ? item : null,
    statement: statement || null,
    ku: KU.test(ku) ? ku : null,
    nhiemVu: NHIEM_VU.test(nhiemVu) ? nhiemVu : null,
  };
}

/** Where "↩ Về gói" goes: the pack's page on the Launcher (same domain, outside /gia-su). */
export const packBackUrl = (slug: string) => `/on-tap/${slug}`;
