import { supabase, TABLES } from '../lib/supabase'

export const shipmentService = {
  // Create a new shipment
  async createShipment(shipmentData) {
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .insert([shipmentData])
      .select()
      .single()
    
    return { data, error }
  },

  // Get all shipments (admin)
  async getAllShipments() {
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .select(`
        *,
        tracking_events (
          id,
          status,
          location,
          timestamp,
          description
        )
      `)
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Update a shipment
  async updateShipment(shipmentId, updateData) {
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', shipmentId)
      .select()
      .single()
    
    return { data, error }
  },

  // Delete a shipment
  async deleteShipment(shipmentId) {
    const { error } = await supabase
      .from(TABLES.SHIPMENTS)
      .delete()
      .eq('id', shipmentId)
    
    return { error }
  },

  // Get shipment by tracking number
  async getShipmentByTrackingNumber(trackingNumber) {
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .select(`
        *,
        tracking_events (
          id,
          status,
          location,
          timestamp,
          description
        )
      `)
      .eq('tracking_number', trackingNumber)
      .single()
    
    return { data, error }
  },

  // Get all shipments for a user
  async getUserShipments(userId) {
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .select(`
        *,
        tracking_events (
          id,
          status,
          location,
          timestamp,
          description
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Update shipment status
  async updateShipmentStatus(shipmentId, status, location, description) {
    // Add tracking event
    const { error: eventError } = await supabase
      .from(TABLES.TRACKING_EVENTS)
      .insert([{
        shipment_id: shipmentId,
        status,
        location,
        description,
        timestamp: new Date().toISOString()
      }])

    if (eventError) return { error: eventError }

    // Update shipment status
    const { data, error } = await supabase
      .from(TABLES.SHIPMENTS)
      .update({ 
        status,
        current_location: location,
        updated_at: new Date().toISOString()
      })
      .eq('id', shipmentId)
      .select()
      .single()
    
    return { data, error }
  },

  // Get tracking events for a shipment
  async getTrackingEvents(shipmentId) {
    const { data, error } = await supabase
      .from(TABLES.TRACKING_EVENTS)
      .select('*')
      .eq('shipment_id', shipmentId)
      .order('timestamp', { ascending: true })
    
    return { data, error }
  }
}
