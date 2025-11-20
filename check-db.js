// Check Supabase connection and table status
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

console.log('Checking Supabase with service role key...')
console.log('URL:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseKey)

async function checkDatabase() {
  try {
    // Try to query the table
    const { data, error, count } = await supabase
      .from('businesses')
      .select('*', { count: 'exact', head: false })
      .limit(5)

    if (error) {
      console.error('❌ Error:', error.message)
      console.log('\n⚠️  The businesses table might not exist yet.')
      console.log('Do you want me to create it? Or does it exist in your Supabase dashboard?')
      return
    }

    console.log(`\n✅ Table exists! Found ${count} total businesses.`)

    if (data && data.length > 0) {
      console.log('\nSample businesses:')
      data.forEach((business, i) => {
        console.log(`\n${i + 1}. ${business.company_name}`)
        console.log(`   Slug: ${business.slug}`)
        console.log(`   Location: ${business.city}, ${business.state}`)
        console.log(`   Colors: ${business.primary_color}`)
      })
    } else {
      console.log('\n⚠️  Table exists but is empty. Need to add test data?')
    }
  } catch (err) {
    console.error('❌ Exception:', err.message)
  }
}

checkDatabase()
