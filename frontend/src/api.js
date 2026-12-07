export async function identify(blobs) {
    const form = new FormData();
    blobs.forEach((b,i) => form.append("files", b, `snapshot${i}.jpg`));
    const res = await fetch("/api/identify", { method: "POST", body: form});
    if(!res.ok) throw new Error(`Server: ${res.status}`);
    return res.json();
}