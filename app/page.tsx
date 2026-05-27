import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

export default async function Page() {
  const { data: bans } = await supabase.from('bans').select('*').order('created_at', { ascending: false });

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Fluid Anti-Cheat - Logs</h1>
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>HWID</th><th>Data</th><th>Motivo</th></tr>
        </thead>
        <tbody>
          {bans?.map((b: any) => (
            <tr key={b.id}>
              <td>{b.hwid}</td>
              <td>{new Date(b.created_at).toLocaleString()}</td>
              <td>{b.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}