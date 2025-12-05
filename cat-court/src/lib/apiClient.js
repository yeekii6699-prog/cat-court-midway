"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseResponse = exports.buildJsonHeaders = exports.getToken = exports.buildUrl = exports.apiBase = void 0;
const DEFAULT_API_PORT = process.env.NEXT_PUBLIC_API_PORT || "8001";
const normalizeBase = (raw) => {
    if (!raw)
        return `http://localhost:${DEFAULT_API_PORT}`;
    if (raw.startsWith("http")) {
        try {
            const url = new URL(raw);
            if (!url.port) {
                url.port = DEFAULT_API_PORT;
            }
            return url.toString().replace(/\/$/, "");
        }
        catch (_a) {
            // ignore parse errors, fall through
        }
    }
    return raw.replace(/\/$/, "");
};
exports.apiBase = normalizeBase(process.env.NEXT_PUBLIC_COOL_API_BASE ||
    process.env.NEXT_PUBLIC_API_BASE ||
    "http://49.51.188.16:8001");
const buildUrl = (path) => `${exports.apiBase}${path}`;
exports.buildUrl = buildUrl;
const getToken = () => typeof window === "undefined" ? "" : localStorage.getItem("userToken") || "";
exports.getToken = getToken;
const buildJsonHeaders = (token) => {
    const headers = { "Content-Type": "application/json" };
    if (token)
        headers.Authorization = token;
    return headers;
};
exports.buildJsonHeaders = buildJsonHeaders;
const parseResponse = async (res) => {
    const extractMessage = (payload) => {
        if (payload && typeof payload === "object") {
            const obj = payload;
            for (const key of ["message", "msg", "error", "data"]) {
                const val = obj[key];
                if (typeof val === "string")
                    return val;
            }
        }
        return undefined;
    };
    let data = null;
    try {
        data = await res.json();
    }
    catch (_a) {
        // ignore
    }
    const code = data && typeof data === "object" && "code" in data
        ? data.code
        : undefined;
    if (!res.ok || (typeof code === "number" && code !== 1000)) {
        const msg = extractMessage(data) || "请求失败，请稍后再试";
        throw new Error(msg);
    }
    if (data && typeof data === "object" && "data" in data) {
        return data.data;
    }
    return data;
};
exports.parseResponse = parseResponse;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXBpQ2xpZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiYXBpQ2xpZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLE1BQU0sZ0JBQWdCLEdBQUcsT0FBTyxDQUFDLEdBQUcsQ0FBQyxvQkFBb0IsSUFBSSxNQUFNLENBQUM7QUFFcEUsTUFBTSxhQUFhLEdBQUcsQ0FBQyxHQUFZLEVBQUUsRUFBRTtJQUNyQyxJQUFJLENBQUMsR0FBRztRQUFFLE9BQU8sb0JBQW9CLGdCQUFnQixFQUFFLENBQUM7SUFDeEQsSUFBSSxHQUFHLENBQUMsVUFBVSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUM7UUFDM0IsSUFBSSxDQUFDO1lBQ0gsTUFBTSxHQUFHLEdBQUcsSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDekIsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLEVBQUUsQ0FBQztnQkFDZCxHQUFHLENBQUMsSUFBSSxHQUFHLGdCQUFnQixDQUFDO1lBQzlCLENBQUM7WUFDRCxPQUFPLEdBQUcsQ0FBQyxRQUFRLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO1FBQzNDLENBQUM7UUFBQyxXQUFNLENBQUM7WUFDUCxvQ0FBb0M7UUFDdEMsQ0FBQztJQUNILENBQUM7SUFDRCxPQUFPLEdBQUcsQ0FBQyxPQUFPLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUFDO0FBQ2hDLENBQUMsQ0FBQztBQUVXLFFBQUEsT0FBTyxHQUFHLGFBQWEsQ0FDbEMsT0FBTyxDQUFDLEdBQUcsQ0FBQyx5QkFBeUI7SUFDbkMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxvQkFBb0I7SUFDaEMsMEJBQTBCLENBQzdCLENBQUM7QUFFSyxNQUFNLFFBQVEsR0FBRyxDQUFDLElBQVksRUFBRSxFQUFFLENBQUMsR0FBRyxlQUFPLEdBQUcsSUFBSSxFQUFFLENBQUM7QUFBakQsUUFBQSxRQUFRLFlBQXlDO0FBRXZELE1BQU0sUUFBUSxHQUFHLEdBQUcsRUFBRSxDQUMzQixPQUFPLE1BQU0sS0FBSyxXQUFXLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxXQUFXLENBQUMsSUFBSSxFQUFFLENBQUM7QUFEbEUsUUFBQSxRQUFRLFlBQzBEO0FBRXhFLE1BQU0sZ0JBQWdCLEdBQUcsQ0FBQyxLQUFjLEVBQUUsRUFBRTtJQUNqRCxNQUFNLE9BQU8sR0FBMkIsRUFBRSxjQUFjLEVBQUUsa0JBQWtCLEVBQUUsQ0FBQztJQUMvRSxJQUFJLEtBQUs7UUFBRSxPQUFPLENBQUMsYUFBYSxHQUFHLEtBQUssQ0FBQztJQUN6QyxPQUFPLE9BQU8sQ0FBQztBQUNqQixDQUFDLENBQUM7QUFKVyxRQUFBLGdCQUFnQixvQkFJM0I7QUFFSyxNQUFNLGFBQWEsR0FBRyxLQUFLLEVBQUUsR0FBYSxFQUFFLEVBQUU7SUFDbkQsTUFBTSxjQUFjLEdBQUcsQ0FBQyxPQUFnQixFQUFzQixFQUFFO1FBQzlELElBQUksT0FBTyxJQUFJLE9BQU8sT0FBTyxLQUFLLFFBQVEsRUFBRSxDQUFDO1lBQzNDLE1BQU0sR0FBRyxHQUFHLE9BQWtDLENBQUM7WUFDL0MsS0FBSyxNQUFNLEdBQUcsSUFBSSxDQUFDLFNBQVMsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLE1BQU0sQ0FBQyxFQUFFLENBQUM7Z0JBQ3RELE1BQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztnQkFDckIsSUFBSSxPQUFPLEdBQUcsS0FBSyxRQUFRO29CQUFFLE9BQU8sR0FBRyxDQUFDO1lBQzFDLENBQUM7UUFDSCxDQUFDO1FBQ0QsT0FBTyxTQUFTLENBQUM7SUFDbkIsQ0FBQyxDQUFDO0lBRUYsSUFBSSxJQUFJLEdBQVksSUFBSSxDQUFDO0lBQ3pCLElBQUksQ0FBQztRQUNILElBQUksR0FBRyxNQUFNLEdBQUcsQ0FBQyxJQUFJLEVBQUUsQ0FBQztJQUMxQixDQUFDO0lBQUMsV0FBTSxDQUFDO1FBQ1AsU0FBUztJQUNYLENBQUM7SUFFRCxNQUFNLElBQUksR0FDUixJQUFJLElBQUksT0FBTyxJQUFJLEtBQUssUUFBUSxJQUFJLE1BQU0sSUFBSSxJQUFJO1FBQ2hELENBQUMsQ0FBRSxJQUEyQixDQUFDLElBQUk7UUFDbkMsQ0FBQyxDQUFDLFNBQVMsQ0FBQztJQUVoQixJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsSUFBSSxDQUFDLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxJQUFJLEtBQUssSUFBSSxDQUFDLEVBQUUsQ0FBQztRQUMzRCxNQUFNLEdBQUcsR0FBRyxjQUFjLENBQUMsSUFBSSxDQUFDLElBQUksWUFBWSxDQUFDO1FBQ2pELE1BQU0sSUFBSSxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUM7SUFDdkIsQ0FBQztJQUVELElBQUksSUFBSSxJQUFJLE9BQU8sSUFBSSxLQUFLLFFBQVEsSUFBSSxNQUFNLElBQUksSUFBSSxFQUFFLENBQUM7UUFDdkQsT0FBUSxJQUEwQixDQUFDLElBQUksQ0FBQztJQUMxQyxDQUFDO0lBRUQsT0FBTyxJQUFJLENBQUM7QUFDZCxDQUFDLENBQUM7QUFsQ1csUUFBQSxhQUFhLGlCQWtDeEIifQ==