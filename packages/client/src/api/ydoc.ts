const API_HOST = process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:4001'

export const ydocApi = {
  get: (id: string) =>
    fetch(`${API_HOST}/api/docs/${id}/ydoc`).then((r) => r.json()),
  save: (id: string, ydoc: string) =>
    fetch(`${API_HOST}/api/docs/${id}/ydoc`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ydoc }),
    }),
}
