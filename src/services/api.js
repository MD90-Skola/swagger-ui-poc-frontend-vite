export async function api(path, opts={}) {
    const res = await fetch(path, {
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...(opts.headers||{}) },
        ...opts
    })
    if (!res.ok) throw new Error(await res.text().catch(()=>res.statusText))
    const ct = res.headers.get('content-type') || ''
    return ct.includes('application/json') ? res.json() : res.text()
}
