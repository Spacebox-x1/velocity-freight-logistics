import { supabase, TABLES } from '../lib/supabase'

export const testimonialService = {
  // Get all testimonials
  async getTestimonials() {
    const { data, error } = await supabase
      .from(TABLES.TESTIMONIALS)
      .select('*')
      .eq('approved', true)
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Get all testimonials (admin)
  async getAllTestimonials() {
    const { data, error } = await supabase
      .from(TABLES.TESTIMONIALS)
      .select('*')
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Add new testimonial
  async addTestimonial(testimonialData) {
    const { data, error } = await supabase
      .from(TABLES.TESTIMONIALS)
      .insert([{
        name: testimonialData.name,
        company: testimonialData.company,
        text: testimonialData.text,
        rating: testimonialData.rating,
        avatar: testimonialData.avatar || '👤',
        approved: false, // Requires admin approval
        created_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    return { data, error }
  },

  // Approve testimonial (admin only)
  async approveTestimonial(testimonialId) {
    const { data, error } = await supabase
      .from(TABLES.TESTIMONIALS)
      .update({ 
        approved: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', testimonialId)
      .select()
      .single()
    
    return { data, error }
  }
}
