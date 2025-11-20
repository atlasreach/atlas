// Quick test script to check Supabase connection
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

console.log('Testing Supabase connection...')
console.log('URL:', supabaseUrl)
console.log('Key:', supabaseKey ? 'Set ✓' : 'Missing ✗')

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    const { data, error } = await supabase
      .from('businesses')
      .select('slug, company_name, city, state, primary_color, secondary_color, accent_color, status')
      .limit(10)

    if (error) {
      console.error('❌ Error:', error.message)
      return
    }

    console.log('\n✅ Connection successful!')
    console.log(`\nFound ${data.length} businesses:\n`)

    data.forEach((business, i) => {
      console.log(`${i + 1}. ${business.company_name}`)
      console.log(`   Slug: ${business.slug}`)
      console.log(`   Location: ${business.city}, ${business.state}`)
      console.log(`   Colors: ${business.primary_color} / ${business.secondary_color} / ${business.accent_color}`)
      console.log(`   Status: ${business.status}`)
      console.log('')
    })
  } catch (err) {
    console.error('❌ Exception:', err.message)
  }
}

testConnection()
