// Show actual table schema
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function showSchema() {
  try {
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .limit(1)

    if (error) {
      console.error('❌ Error:', error)
      return
    }

    if (data && data.length > 0) {
      console.log('Actual columns in businesses table:')
      console.log(Object.keys(data[0]).join('\n'))
      console.log('\nSample row:')
      console.log(JSON.stringify(data[0], null, 2))
    }
  } catch (err) {
    console.error('❌ Exception:', err)
  }
}

showSchema()
