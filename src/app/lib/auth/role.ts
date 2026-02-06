export function requireAdmin(ok: boolean) {
  if (!ok) {
    const err = new Error("Unauthorized");
    // @ts-expect-error attach status
    err.status = 401;
    throw err;
  }
}