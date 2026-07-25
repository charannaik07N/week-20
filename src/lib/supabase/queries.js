export async function fetchInvoicesQuery(supabase, filters = {}) {
  let query = supabase.from('invoices').select('*, clients(*)');

  if (filters.status && filters.status !== 'all') {
    query = query.eq('status', filters.status);
  }

  if (filters.search) {
    query = query.ilike('id', `%${filters.search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function fetchInvoiceByIdQuery(supabase, invoiceId) {
  const { data, error } = await supabase
    .from('invoices')
    .select('*, clients(*), invoice_items(*)')
    .eq('id', invoiceId)
    .single();

  if (error) throw error;
  return data;
}
