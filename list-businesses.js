// List all businesses with their actual data
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function listBusinesses() {
  try {
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .not('slug', 'is', null)
      .limit(10)

    if (error) {
      console.error('❌ Error:', error)
      return
    }

    console.log(`Found ${data.length} businesses with slugs:\n`)

    data.forEach((business, i) => {
      console.log(`${i + 1}. Company: ${business.company_name || 'No name'}`)
      console.log(`   Slug: ${business.slug || 'No slug'}`)
      console.log(`   Phone: ${business.phone || 'No phone'}`)
      console.log(`   Location: ${business.city}, ${business.state}`)
      console.log(`   Primary Color: ${business.primary_color || 'Not set'}`)
      console.log(`   Status: ${business.status || 'Not set'}`)
      console.log(`   URL: https://271ad595-26a0-4685-8ca7-40fc5494945a-00-acep6cglguwl.spock.replit.dev/hvac/${business.slug}`)
      console.log('')
    })

    // Show column names
    if (data.length > 0) {
      console.log('\nAvailable columns:', Object.keys(data[0]).join(', '))
    }
  } catch (err) {
    console.error('❌ Exception:', err)
  }
}

listBusinesses()
