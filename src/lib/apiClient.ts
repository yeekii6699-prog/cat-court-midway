const DEFAULT_API_PORT = process.env.NEXT_PUBLIC_API_PORT || "8001";

const normalizeBase = (raw?: string) => {
  if (!raw) return `http://localhost:${DEFAULT_API_PORT}`;
  if (raw.startsWith("http")) {
    try {
      const url = new URL(raw);
      if (!url.port) {
        url.port = DEFAULT_API_PORT;
      }
      return url.toString().replace(/\/$/, "");
    } catch {
      // ignore parse errors, fall through
    }
  }
  return raw.replace(/\/$/, "");
};

export const apiBase = normalizeBase(
  process.env.NEXT_PUBLIC_COOL_API_BASE ||
    process.env.NEXT_PUBLIC_API_BASE ||
    "http://49.51.188.16:8001",
);

export const buildUrl = (path: string) => `${apiBase}${path}`;

export const getToken = () =>
  typeof window === "undefined" ? "" : localStorage.getItem("userToken") || "";

export const buildJsonHeaders = (token?: string) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = token;
  return headers;
};

export const parseResponse = async (res: Response) => {
  const extractMessage = (payload: unknown): string | undefined => {
    if (payload && typeof payload === "object") {
      const obj = payload as Record<string, unknown>;
      for (const key of ["message", "msg", "error", "data"]) {
        const val = obj[key];
        if (typeof val === "string") return val;
      }
    }
    return undefined;
  };

  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // ignore
  }

  const code =
    data && typeof data === "object" && "code" in data
      ? (data as { code?: unknown }).code
      : undefined;

  if (!res.ok || (typeof code === "number" && code !== 1000)) {
    const msg = extractMessage(data) || "请求失败，请稍后再试";
    throw new Error(msg);
  }

  if (data && typeof data === "object" && "data" in data) {
    return (data as { data: unknown }).data;
  }

  return data;
};
