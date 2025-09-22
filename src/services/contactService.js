import { supabase, TABLES } from '../lib/supabase'

export const contactService = {
  // Submit contact form
  async submitContactForm(formData) {
    const { data, error } = await supabase
      .from(TABLES.CONTACT_MESSAGES)
      .insert([{
        name: formData.name,
        email: formData.email,
        company: formData.company || null,
        message: formData.message,
        status: 'new',
        created_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    return { data, error }
  },

  // Get all contact messages (admin only)
  async getContactMessages() {
    const { data, error } = await supabase
      .from(TABLES.CONTACT_MESSAGES)
      .select('*')
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Update message status
  async updateMessageStatus(messageId, status) {
    const { data, error } = await supabase
      .from(TABLES.CONTACT_MESSAGES)
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', messageId)
      .select()
      .single()
    
    return { data, error }
  }
}
