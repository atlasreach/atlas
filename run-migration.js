// Run database migration
const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function runMigration() {
  try {
    const sql = fs.readFileSync('migration.sql', 'utf8')

    // Split by semicolon and run each statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'))

    console.log(`Running ${statements.length} SQL statements...\n`)

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i]
      console.log(`[${i + 1}/${statements.length}] Running statement...`)

      const { data, error } = await supabase.rpc('exec_sql', {
        sql_query: statement
      })

      if (error) {
        console.error(`❌ Error on statement ${i + 1}:`, error.message)
        console.log('Statement:', statement.substring(0, 100) + '...')
      } else {
        console.log(`✅ Success`)
      }
    }

    console.log('\n✅ Migration complete! Checking results...\n')

    // Verify the changes
    const { data, error } = await supabase
      .from('businesses')
      .select('slug, company_name, primary_color, status')
      .not('slug', 'is', null)
      .limit(5)

    if (error) {
      console.error('Error verifying:', error.message)
      return
    }

    console.log('Sample businesses:')
    data.forEach((b, i) => {
      console.log(`${i + 1}. ${b.company_name}`)
      console.log(`   Slug: ${b.slug}`)
      console.log(`   Color: ${b.primary_color}`)
      console.log(`   Status: ${b.status}\n`)
    })

  } catch (err) {
    console.error('❌ Exception:', err.message)
  }
}

runMigration()
