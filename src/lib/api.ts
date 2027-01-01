/**
 * Talks to the StudioSpace server. next.config.ts passes /api on to it, so the
 * login cookies go along by themselves.
 */

/** Something went wrong. `message` is ready to show to the person. */
export class ApiError extends Error {
  constructor(
    /** The server's answer, or 0 when it couldn't be reached. */
    readonly status: number,
    message: string,
    /** Problems with single form fields, by field name. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

const UNREACHABLE = "We can't reach StudioSpace right now. Check your connection and try again.";

export async function api<T>(
  path: string,
  options: { method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; body?: unknown } = {},
): Promise<T> {
  const { method = "GET", body } = options;
  // A file goes as it is, with its own type. Everything else goes as JSON.
  const isFile = body instanceof Blob;
  let res: Response;
  let data: unknown;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers:
        body === undefined || isFile ? undefined : { "content-type": "application/json" },
      body: body === undefined || isFile ? body : JSON.stringify(body),
    });
    // The server always answers in JSON. Anything else means it isn't running.
    data = await res.json();
  } catch {
    throw new ApiError(0, UNREACHABLE);
  }
  if (!res.ok) throw refusal(res.status, data);
  return data as T;
}

function refusal(status: number, data: unknown) {
  const problem = data as { error?: string; message?: string; fields?: Record<string, string> };
  return new ApiError(
    status,
    problem?.error ?? problem?.message ?? "Something went wrong. Please try again.",
    problem?.fields,
  );
}

/** Saves a file from the server on the person's device. */
export async function download(path: string, fileName: string) {
  let file: Blob;
  try {
    const res = await fetch(`/api${path}`);
    if (!res.ok) throw refusal(res.status, await res.json());
    file = await res.blob();
  } catch (error) {
    throw error instanceof ApiError ? error : new ApiError(0, UNREACHABLE);
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = fileName;
  link.click();
  // Some browsers start reading the file a moment later.
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

/** The words to show for any error. */
export function errorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
}
