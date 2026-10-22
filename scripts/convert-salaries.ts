import dotenv from "dotenv"
import path from "path"
import mongoose from "mongoose"

// Load environment variables from .env in workspace root
dotenv.config({ path: path.resolve(process.cwd(), ".env") })

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error("❌ Error: MONGODB_URI is not defined in .env")
  process.exit(1)
}

interface JobDoc {
  _id: mongoose.Types.ObjectId
  title: string
  company: string
  salary?: {
    min?: number
    max?: number
    currency?: string
  }
}

async function convertSalaries() {
  const isDryRun = process.argv.includes("--dry-run")
  const forceAll = process.argv.includes("--force-all")
  
  console.log("==================================================")
  console.log("🔄 HireAIble Salary Conversion Script (Annual -> Monthly)")
  console.log("==================================================")
  if (isDryRun) {
    console.log("🔍 Running in DRY-RUN mode. No changes will be saved to the database.\n")
  } else {
    console.log("⚡ Running in EXECUTE mode. Changes will be saved to the database.\n")
  }

  try {
    console.log("Connecting to MongoDB...")
    await mongoose.connect(MONGODB_URI!)
    console.log("✅ Connected to MongoDB successfully.\n")

    const collection = mongoose.connection.collection<JobDoc>("jobs")
    const jobs = await collection.find({}).toArray()

    console.log(`Found ${jobs.length} total jobs in database.\n`)

    let convertedCount = 0
    let alreadyMonthlyCount = 0
    let skippedCount = 0

    for (const job of jobs) {
      if (!job.salary || (job.salary.min === undefined && job.salary.max === undefined)) {
        skippedCount++
        continue
      }

      const originalMin = job.salary.min
      const originalMax = job.salary.max
      const currency = job.salary.currency || "INR"

      // Skip invalid / placeholder zero salaries
      const isZeroMin = originalMin === undefined || originalMin === null || originalMin === 0
      const isZeroMax = originalMax === undefined || originalMax === null || originalMax === 0
      if (isZeroMin && isZeroMax) {
        skippedCount++
        continue
      }

      // In India, annual salaries are typically >= 1,00,000 INR (1 LPA, e.g. 1.2 LPA = 120,000, 2.4 LPA = 240,000).
      // Figures < 1,00,000 (e.g. 15k, 25k, 38k, 75k) are already monthly salaries entered directly.
      const highestVal = Math.max(originalMin || 0, originalMax || 0)
      const isLikelyAlreadyMonthly = highestVal > 0 && highestVal < 100000 && !forceAll

      const formatSalaryDisplay = (min?: number, max?: number, curr = "INR") => {
        if (min !== undefined && max !== undefined && min > 0 && max > 0) {
          if (min === max) return `${curr} ${min.toLocaleString()}`
          return `${curr} ${min.toLocaleString()} - ${max.toLocaleString()}`
        }
        if (min !== undefined && min > 0) return `${curr} ${min.toLocaleString()}+`
        if (max !== undefined && max > 0) return `Up to ${curr} ${max.toLocaleString()}`
        return "-"
      }

      if (isLikelyAlreadyMonthly) {
        console.log(`ℹ️  Job: "${job.title}" at "${job.company}"`)
        console.log(`   Current Salary  : ${formatSalaryDisplay(originalMin, originalMax, currency)}/mo`)
        console.log(`   Note            : [ALREADY MONTHLY (< ₹1L)] - Kept as monthly.\n`)
        alreadyMonthlyCount++
        continue
      }

      // Divide by 12 and round to nearest integer
      const newMin = originalMin && originalMin > 0 ? Math.round(originalMin / 12) : undefined
      const newMax = originalMax && originalMax > 0 ? Math.round(originalMax / 12) : undefined

      console.log(`📌 Job: "${job.title}" at "${job.company}"`)
      console.log(`   Before (Annual) : ${formatSalaryDisplay(originalMin, originalMax, currency)}`)
      console.log(`   After  (Monthly): ${formatSalaryDisplay(newMin, newMax, currency)}/mo`)

      if (!isDryRun) {
        await collection.updateOne(
          { _id: job._id },
          {
            $set: {
              "salary.min": newMin,
              "salary.max": newMax,
              "salary.currency": currency,
            },
          }
        )
      }

      convertedCount++
      console.log("   Status: " + (isDryRun ? "[DRY-RUN - PREVIEWED]" : "✅ Updated in Database") + "\n")
    }

    console.log("==================================================")
    console.log("📊 Conversion Summary:")
    console.log(`   Total Jobs Scanned     : ${jobs.length}`)
    console.log(`   Annual Converted (÷ 12): ${convertedCount}`)
    console.log(`   Already Monthly Kept   : ${alreadyMonthlyCount}`)
    console.log(`   Skipped (No/Zero Salary): ${skippedCount}`)
    console.log("==================================================")

    if (isDryRun) {
      console.log("\n💡 To execute and apply these changes permanently, run:")
      console.log("   npm run convert-salaries\n")
    } else {
      console.log("\n🎉 Database conversion complete! All salaries are now monthly.")
    }

    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error("❌ Error during salary conversion:", error)
    await mongoose.disconnect()
    process.exit(1)
  }
}

convertSalaries()
